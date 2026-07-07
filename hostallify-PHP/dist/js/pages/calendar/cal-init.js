!(function ($) {
  "use strict";

  var CalendarApp = function () {
    this.$body = $("body");
    (this.$calendar = $("#calendar")),
      (this.$event = "#calendar-events div.calendar-events"),
      (this.$categoryForm = $("#add-new-event form")),
      (this.$extEvents = $("#calendar-events")),
      (this.$modal = $("#my-event")),
      (this.$saveCategoryBtn = $(".save-category")),
      (this.$calendarObj = null);
  };

  (CalendarApp.prototype.onDrop = function (eventObj, date) {
    var $this = this;
    var originalEventObject = eventObj.data("eventObject");
    var $categoryClass = eventObj.attr("data-class");
    var copiedEventObject = $.extend({}, originalEventObject);
    copiedEventObject.start = date;
    if ($categoryClass) copiedEventObject["className"] = [$categoryClass];
    $this.$calendar.fullCalendar("renderEvent", copiedEventObject, true);
    if ($("#drop-remove").is(":checked")) {
      eventObj.remove();
    }
  }),
    (CalendarApp.prototype.enableDrag = function () {
      $(this.$event).each(function () {
        var eventObject = {
          title: $.trim($(this).text()),
        };
        $(this).data("eventObject", eventObject);
        $(this).draggable({
          zIndex: 999,
          revert: true,
          revertDuration: 0,
        });
      });
    });
  (CalendarApp.prototype.init = function () {
    this.enableDrag();
    var date = new Date();
    var d = date.getDate();
    var m = date.getMonth();
    var y = date.getFullYear();
    var form = "";
    var today = new Date($.now());

    var defaultEvents = [
      {
        title: "Meeting #3",
        start: new Date($.now() + 506800000),
        className: "bg-info",
      },
      {
        title: "Submission #1",
        start: today,
        end: today,
        className: "bg-danger",
      },
      {
        title: "Meetup #6",
        start: new Date($.now() + 848000000),
        className: "bg-info",
      },
      {
        title: "Seminar #4",
        start: new Date($.now() - 1099000000),
        end: new Date($.now() - 919000000),
        className: "bg-warning",
      },
      {
        title: "Event Conf.",
        start: new Date($.now() - 1199000000),
        end: new Date($.now() - 1199000000),
        className: "bg-purple",
      },
      {
        title: "Meeting #5",
        start: new Date($.now() - 399000000),
        end: new Date($.now() - 219000000),
        className: "bg-info",
      },
      {
        title: "Submission #2",
        start: new Date($.now() + 868000000),
        className: "bg-danger",
      },
      {
        title: "Seminar #5",
        start: new Date($.now() + 348000000),
        className: "bg-success",
      },
    ];

    var $this = this;
    $this.$calendarObj = $this.$calendar.fullCalendar({
      slotDuration: "00:15:00",
      minTime: "08:00:00",
      maxTime: "19:00:00",
      defaultView: "month",
      handleWindowResize: true,

      header: {
        left: "prev,next today",
        center: "title",
        right: "month,agendaWeek,agendaDay",
      },
      events: defaultEvents,
      editable: true,
      droppable: true,
      eventLimit: true,
      selectable: true,
      drop: function (date) {
        $this.onDrop($(this), date);
      },
      select: function (start, end, allDay) {
        $this.onSelect(start, end, allDay);
      },
      eventClick: function (calEvent, jsEvent, view) {
        $this.onEventClick(calEvent, jsEvent, view);
      },
    });
  }),
    ($.CalendarApp = new CalendarApp()),
    ($.CalendarApp.Constructor = CalendarApp);
})(window.jQuery),
  $(window).on("load", function () {
    $.CalendarApp.init();
  });
