(function(){
  'use strict';

  angular.module('taskExpenseApp')
  .controller('DashboardCtrl', function($scope, TaskService, ExpenseService){
    $scope.taskStats = { total:0, done:0, pending:0 };
    $scope.totalSpend = 0;
    $scope.byCategory = {};

    function refresh(){
      $scope.taskStats = TaskService.stats();
      $scope.totalSpend = ExpenseService.totalSpend();
      $scope.byCategory = ExpenseService.totalsByCategory();
    }

    $scope.completionPct = function(){
      var s = $scope.taskStats;
      return s.total ? Math.round((s.done / s.total) * 100) : 0;
    };

    Promise.all([ TaskService.init(), ExpenseService.init() ]).then(function(){
      refresh();
      $scope.$applyAsync();
    });

    $scope.$on('data:changed', refresh);
  });

})();
