(function(){
  'use strict';

  angular.module('taskExpenseApp')
  .factory('TaskService', function($http, $window, $rootScope){
    var LS_KEY = 'taskExpense.tasks';
    var tasks = [];

    function loadFromLocal(){
      try {
        var raw = $window.localStorage.getItem(LS_KEY);
        tasks = raw ? JSON.parse(raw) : [];
      } catch(e){ tasks = []; }
    }

    function saveToLocal(){
      $window.localStorage.setItem(LS_KEY, angular.toJson(tasks));
      $rootScope.$broadcast('data:changed');
    }

    function bootstrapFromMock(){
      return $http.get('app/data/mock-data.json').then(function(res){
        if(Array.isArray(res.data.tasks)){
          tasks = res.data.tasks;
          saveToLocal();
        }
        return tasks;
      });
    }


    // Store dates as local YYYY-MM-DD strings (toISOString() would shift to UTC)
    function toDateString(d){
      if(!(d instanceof Date) || isNaN(d)) return d || null;
      function pad(n){ return (n < 10 ? '0' : '') + n; }
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    loadFromLocal();

    return {
      init: function(){
        if(tasks.length === 0){
          return bootstrapFromMock();
        } else {
          return Promise.resolve(tasks);
        }
      },
      all: function(){ return tasks; },
      add: function(task){
        task = angular.extend({ title:'', description:'', completed:false, due:null, priority:'normal' }, task||{});
        task.due = toDateString(task.due);
        tasks.push(task);
        saveToLocal();
      },
      update: function(index, patch){
        tasks[index] = angular.extend({}, tasks[index], patch||{});
        saveToLocal();
      },
      remove: function(index){
        tasks.splice(index,1);
        saveToLocal();
      },
      clearCompleted: function(){
        tasks = tasks.filter(function(t){ return !t.completed; });
        saveToLocal();
      },
      stats: function(){
        var total = tasks.length;
        var done = tasks.filter(function(t){ return t.completed; }).length;
        return { total: total, done: done, pending: total - done };
      }
    };
  });

})();