(function(){
  'use strict';
  // Simple horizontal bar chart rendered with pure DOM/CSS (no external libs)
  angular.module('taskExpenseApp')
  .directive('expenseChart', function(){
    return {
      restrict: 'E',
      scope: { data:'=' },
      template: [
        '<div class="chart" role="list">',
          '<div class="chart-row" role="listitem" ng-repeat="(cat, val) in data">',
            '<div class="chart-label" title="{{cat}}">{{cat}}</div>',
            '<div class="chart-bar-value">{{val | currencyFormat}}</div>',
            '<div class="chart-bar" aria-hidden="true">',
              '<div class="chart-bar-fill" ng-style="{width: getWidth(val)}"></div>',
            '</div>',
          '</div>',
          '<p class="chart-empty" ng-if="isEmpty()">No expenses yet.</p>',
        '</div>'
      ].join(''),
      link: function(scope){
        function maxVal(obj){
          var m = 0;
          angular.forEach(obj, function(v){ v = parseFloat(v)||0; if(v>m) m=v; });
          return m||1;
        }
        scope.getWidth = function(v){
          v = parseFloat(v)||0;
          var m = maxVal(scope.data||{});
          return ( (v/m)*100 ).toFixed(2) + '%';
        };
        scope.isEmpty = function(){
          return !scope.data || Object.keys(scope.data).length === 0;
        };
      }
    };
  });
})();
