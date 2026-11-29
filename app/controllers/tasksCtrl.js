(function(){
  'use strict';

  angular.module('taskExpenseApp')
  .controller('TasksCtrl', function($scope, TaskService){
    $scope.statusFilter = '';
    $scope.search = '';

    function blankTask(){
      return { title:'', description:'', due:null, priority:'normal', completed:false };
    }
    $scope.newTask = blankTask();

    function init(){
      TaskService.init().then(function(){
        $scope.tasks = TaskService.all();
        $scope.$applyAsync();
      });
    }
    init();

    $scope.addTask = function(form){
      if(form.$invalid) return;
      TaskService.add(angular.copy($scope.newTask));
      $scope.tasks = TaskService.all();
      $scope.newTask = blankTask();
      form.$setPristine(); form.$setUntouched();
    };

    $scope.toggle = function(task){
      var idx = $scope.tasks.indexOf(task);
      if(idx > -1) TaskService.update(idx, { completed: task.completed });
    };

    // Remove by object reference so filtered views delete the right item
    $scope.remove = function(task){
      var idx = $scope.tasks.indexOf(task);
      if(idx > -1) TaskService.remove(idx);
    };

    $scope.clearCompleted = function(){
      TaskService.clearCompleted();
      $scope.tasks = TaskService.all();
    };
  });

})();
