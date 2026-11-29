(function(){
  'use strict';
  angular.module('taskExpenseApp')
  .filter('statusFilter', function(){
    return function(tasks, status){
      if(!Array.isArray(tasks)) return tasks;
      if(!status) return tasks;
      var desired = (status === 'done');
      return tasks.filter(function(t){ return !!t.completed === desired; });
    };
  });
})();