sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/m/MessageBox",
  "newehsm/model/formatter"
], function (Controller, Filter, FilterOperator, MessageBox, formatter) {
  "use strict";

  return Controller.extend("newehsm.controller.Dashboard", {
    formatter: formatter,

    onInit: function () {
      this.getOwnerComponent().getRouter().getRoute("Dashboard").attachPatternMatched(this._onMatched, this);
    },

    onRefresh: function () {
      this._loadDashboardData();
    },

    onLogout: function () {
      var oSession = this.getOwnerComponent().getModel("session");
      oSession.setProperty("/loggedIn", false);
      oSession.setProperty("/userId", "");
      oSession.setProperty("/message", "You have been logged out.");
      this.getOwnerComponent().getModel("dashboard").setData({
        incidents: [],
        risks: [],
        incidentCount: 0,
        riskCount: 0,
        openIncidentCount: 0,
        openRiskCount: 0,
        lastUpdated: ""
      });
      this.getOwnerComponent().getRouter().navTo("Login", {}, true);
    },

    onIncidentSearch: function (oEvent) {
      this._searchTable("incidentTable", oEvent.getParameter("query") || oEvent.getParameter("newValue"), [
        "IncidentID",
        "Title",
        "CategoryText",
        "StatusText",
        "CreatedBy",
        "ReportingSource"
      ]);
    },

    onRiskSearch: function (oEvent) {
      this._searchTable("riskTable", oEvent.getParameter("query") || oEvent.getParameter("newValue"), [
        "RiskID",
        "RiskTitle",
        "RiskType",
        "StatusText",
        "Location",
        "CreatedBy"
      ]);
    },

    _onMatched: function () {
      if (!this.getOwnerComponent().getModel("session").getProperty("/loggedIn")) {
        this.getOwnerComponent().getRouter().navTo("Login", {}, true);
        return;
      }

      this._loadDashboardData();
    },

    _loadDashboardData: function () {
      var oSession = this.getOwnerComponent().getModel("session");
      var oDashboard = this.getOwnerComponent().getModel("dashboard");

      oSession.setProperty("/busy", true);

      Promise.all([
        this._readEntitySet("incidentOData", "/ZEHSM_project"),
        this._readEntitySet("riskOData", "/ZEHSM_RISK_NA")
      ]).then(function (aResults) {
        var aIncidents = aResults[0];
        var aRisks = aResults[1];

        oDashboard.setData({
          incidents: aIncidents,
          risks: aRisks,
          incidentCount: aIncidents.length,
          riskCount: aRisks.length,
          openIncidentCount: this._countOpen(aIncidents),
          openRiskCount: this._countOpen(aRisks),
          lastUpdated: new Date().toLocaleString()
        });
      }.bind(this)).catch(function (oError) {
        MessageBox.error(this._extractError(oError) || "Unable to load EHSM dashboard data");
      }.bind(this)).finally(function () {
        oSession.setProperty("/busy", false);
      });
    },

    _readEntitySet: function (sModelName, sPath) {
      return new Promise(function (resolve, reject) {
        this.getOwnerComponent().getModel(sModelName).read(sPath, {
          success: function (oData) {
            resolve(oData.results || []);
          },
          error: reject
        });
      }.bind(this));
    },

    _countOpen: function (aItems) {
      return aItems.filter(function (oItem) {
        var sStatus = String(oItem.StatusText || "").toLowerCase();
        return sStatus === "new" || sStatus === "open" || sStatus === "in process";
      }).length;
    },

    _searchTable: function (sTableId, sQuery, aFields) {
      var oTable = this.byId(sTableId);
      var oBinding = oTable.getBinding("items");

      if (!sQuery) {
        oBinding.filter([]);
        return;
      }

      var aFilters = aFields.map(function (sField) {
        return new Filter(sField, FilterOperator.Contains, sQuery);
      });

      oBinding.filter(new Filter({
        filters: aFilters,
        and: false
      }));
    },

    _extractError: function (oError) {
      try {
        var oBody = JSON.parse(oError.responseText);
        return oBody.error.message.value;
      } catch (e) {
        return oError.message;
      }
    }
  });
});
