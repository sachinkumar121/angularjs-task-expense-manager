(function(){
  'use strict';
  angular.module('taskExpenseApp')
  .directive('taskCard', function(){
    return {
      restrict: 'E',
      scope: { task:'=', onToggle:'&', onRemove:'&' },
      template: [
        '<div class="task-card" ng-class="{completed: task.completed}">',
          '<input class="task-check" type="checkbox" id="task-{{$id}}" ng-model="task.completed" ng-change="onToggle({task: task})" ',
                 'aria-label="Mark {{task.title}} as {{task.completed ? \'pending\' : \'done\'}}" />',
          '<div class="task-body">',
            '<label class="title" for="task-{{$id}}">{{task.title}}</label>',
            '<p class="desc" ng-if="task.description" ng-bind="task.description"></p>',
            '<div class="meta">',
              '<span class="badge" ng-class="task.priority">{{task.priority | uppercase}}</span>',
              '<span class="meta-item" ng-if="task.due">',
                '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
                'Due {{task.due | date:"mediumDate"}}',
              '</span>',
              '<span class="meta-item" ng-class="{\'status-done\': task.completed}">{{task.completed ? "Done" : "Pending"}}</span>',
            '</div>',
          '</div>',
          '<button type="button" class="icon-btn" ng-click="onRemove()" aria-label="Delete task {{task.title}}" title="Delete">',
            '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
          '</button>',
        '</div>'
      ].join('')
    };
  });
})();
