(function(){
  'use strict';
  angular.module('taskExpenseApp')
  .filter('currencyFormat', function($filter){
    return function(value, symbol){
      symbol = (typeof symbol === 'string') ? symbol : '₹';
      var num = parseFloat(value)||0;
      // Use Angular's built-in number filter for grouping
      return symbol + ' ' + $filter('number')(num, 2);
    };
  });
})();