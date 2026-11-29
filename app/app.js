(function(){
  'use strict';

  // Bump when views change so browsers don't serve stale cached templates
  var ASSET_VERSION = '3';
  function view(name){ return 'app/views/' + name + '.html?v=' + ASSET_VERSION; }

  angular.module('taskExpenseApp', ['ngRoute','ngAnimate'])
  .config(function($routeProvider){
    $routeProvider
      .when('/dashboard', {
        templateUrl: view('dashboard'),
        controller: 'DashboardCtrl'
      })
      .when('/tasks', {
        templateUrl: view('tasks'),
        controller: 'TasksCtrl'
      })
      .when('/expenses', {
        templateUrl: view('expenses'),
        controller: 'ExpensesCtrl'
      })
      .otherwise({ redirectTo: '/dashboard' });
  })
  .run(function($rootScope, $location, $window){
    var THEME_KEY = 'taskExpense.theme';
    var root = $window.document.documentElement;

    // Highlight the current route in the top navigation
    $rootScope.isActive = function(path){
      return $location.path() === path;
    };

    // Light / dark theme (initial value is set by an inline script in index.html)
    $rootScope.theme = root.getAttribute('data-theme') || 'light';
    $rootScope.toggleTheme = function(){
      $rootScope.theme = ($rootScope.theme === 'dark') ? 'light' : 'dark';
      root.setAttribute('data-theme', $rootScope.theme);
      try { $window.localStorage.setItem(THEME_KEY, $rootScope.theme); } catch(e){}
    };

    // Example of a global listener for events
    $rootScope.$on('data:changed', function(){
      // could be used to trigger analytics, persistence, etc.
    });
  });

})();
