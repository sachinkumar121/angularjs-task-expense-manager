(function(){
  'use strict';

  angular.module('taskExpenseApp')
  .controller('ExpensesCtrl', function($scope, ExpenseService){
    $scope.categories = ['General', 'Food', 'Travel', 'Utilities', 'Shopping'];
    $scope.filter = { category:null, q:'' };

    // <input type="date"> requires a Date object as its model in AngularJS 1.x
    function blankExpense(){
      var today = new Date();
      today.setHours(0,0,0,0);
      return { title:'', category:'General', amount:null, date: today };
    }
    $scope.newExpense = blankExpense();

    function refresh(){
      $scope.expenses = ExpenseService.all();
      $scope.byCategory = ExpenseService.totalsByCategory();
    }

    ExpenseService.init().then(function(){
      refresh();
      $scope.$applyAsync();
    });

    $scope.addExpense = function(form){
      if(form.$invalid) return;
      ExpenseService.add(angular.copy($scope.newExpense));
      $scope.newExpense = blankExpense();
      refresh();
      form.$setPristine(); form.$setUntouched();
    };

    // Remove by object reference so filtered views delete the right item
    $scope.remove = function(expense){
      var idx = $scope.expenses.indexOf(expense);
      if(idx > -1) ExpenseService.remove(idx);
      refresh();
    };

    $scope.sum = function(list){
      return (list || []).reduce(function(total, e){ return total + (parseFloat(e.amount) || 0); }, 0);
    };

    $scope.$on('data:changed', function(){
      $scope.byCategory = ExpenseService.totalsByCategory();
    });
  });

})();
