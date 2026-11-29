(function(){
  'use strict';
  angular.module('taskExpenseApp')
  .filter('propsFilter', function () {
    return function (items, props) {
      if(!Array.isArray(items)) return items;
      var out = [];
      var keys = Object.keys(props||{});
      items.forEach(function(item){
        var itemMatches = false;
        for (var i=0; i<keys.length; i++) {
          var prop = keys[i];
          var text = props[prop].toLowerCase();
          if (item[prop] && (''+item[prop]).toLowerCase().indexOf(text) !== -1) {
            itemMatches = true;
            break;
          }
        }
        if (itemMatches) { out.push(item); }
      });
      return out;
    };
  });
})();