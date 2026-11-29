(function(){
  'use strict';

  angular.module('taskExpenseApp')
  .factory('ExpenseService', function($http, $window, $rootScope){
    var LS_KEY = 'taskExpense.expenses';
    var expenses = [];

    function loadFromLocal(){
      try {
        var raw = $window.localStorage.getItem(LS_KEY);
        expenses = raw ? JSON.parse(raw) : [];
      } catch(e){ expenses = []; }
    }

    function saveToLocal(){
      $window.localStorage.setItem(LS_KEY, angular.toJson(expenses));
      $rootScope.$broadcast('data:changed');
    }

    function bootstrapFromMock(){
      return $http.get('app/data/mock-data.json').then(function(res){
        if(Array.isArray(res.data.expenses)){
          expenses = res.data.expenses;
          saveToLocal();
        }
        return expenses;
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
        if(expenses.length === 0){
          return bootstrapFromMock();
        } else {
          return Promise.resolve(expenses);
        }
      },
      all: function(){ return expenses; },
      add: function(expense){
        expense = angular.extend({ title:'', category:'General', amount:0, date:new Date() }, expense||{});
        expense.date = toDateString(expense.date);
        expense.amount = parseFloat(expense.amount)||0;
        expenses.push(expense);
        saveToLocal();
      },
      update: function(index, patch){
        expenses[index] = angular.extend({}, expenses[index], patch||{});
        expenses[index].amount = parseFloat(expenses[index].amount)||0;
        saveToLocal();
      },
      remove: function(index){
        expenses.splice(index,1);
        saveToLocal();
      },
      totalsByCategory: function(){
        return expenses.reduce(function(acc, e){
          acc[e.category] = (acc[e.category]||0)+ (parseFloat(e.amount)||0);
          return acc;
        },{});
      },
      totalSpend: function(){
        return expenses.reduce(function(sum,e){ return sum + (parseFloat(e.amount)||0); }, 0);
      }
    };
  });

})();