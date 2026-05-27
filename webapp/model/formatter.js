sap.ui.define([], function () {
  "use strict";

  return {
    sapDateTime: function (sValue) {
      if (!sValue || String(sValue).length < 8) {
        return "";
      }

      var sText = String(sValue);
      var sYear = sText.slice(0, 4);
      var sMonth = sText.slice(4, 6);
      var sDay = sText.slice(6, 8);
      var sHour = sText.slice(8, 10) || "00";
      var sMinute = sText.slice(10, 12) || "00";

      return sDay + "." + sMonth + "." + sYear + " " + sHour + ":" + sMinute;
    },

    statusState: function (sStatus) {
      var sValue = String(sStatus || "").toLowerCase();

      if (sValue === "new" || sValue === "open") {
        return "Warning";
      }

      if (sValue === "closed" || sValue === "completed") {
        return "Success";
      }

      if (sValue === "rejected" || sValue === "cancelled") {
        return "Error";
      }

      return "Information";
    }
  };
});
