sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("newehsm.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      this.setModel(new JSONModel({
        loggedIn: false,
        userId: "",
        message: "",
        busy: false
      }), "session");

      this.setModel(new JSONModel({
        incidents: [],
        risks: [],
        incidentCount: 0,
        riskCount: 0,
        openIncidentCount: 0,
        openRiskCount: 0,
        lastUpdated: ""
      }), "dashboard");

      this.getRouter().initialize();
    }
  });
});
