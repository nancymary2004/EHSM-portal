sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox",
  "sap/m/MessageToast"
], function (Controller, JSONModel, MessageBox, MessageToast) {
  "use strict";

  return Controller.extend("newehsm.controller.Login", {
    onInit: function () {
      this.getView().setModel(new JSONModel({
        userId: "",
        password: ""
      }), "login");
    },

    onLogin: function () {
      var oLoginData = this.getView().getModel("login").getData();
      var sUserId = (oLoginData.userId || "").trim();
      var sPassword = oLoginData.password || "";

      if (!sUserId || !sPassword) {
        MessageToast.show("Enter Employee ID and Password");
        return;
      }

      this._setBusy(true);
      this._setSessionMessage("");

      var sPath = "/LOGINSet(UserId='" + this._escapeODataString(sUserId) + "',Password='" + this._escapeODataString(sPassword) + "')";

      this.getOwnerComponent().getModel().read(sPath, {
        success: function (oData) {
          this._setBusy(false);

          if (String(oData.IsValid).toLowerCase() === "true") {
            var oSession = this.getOwnerComponent().getModel("session");
            oSession.setProperty("/loggedIn", true);
            oSession.setProperty("/userId", sUserId);
            oSession.setProperty("/message", oData.Message || "Login successful");
            this.getOwnerComponent().getRouter().navTo("Dashboard");
            return;
          }

          MessageBox.error(oData.Message || "Invalid Employee ID or Password");
        }.bind(this),
        error: function (oError) {
          this._setBusy(false);
          MessageBox.error(this._extractError(oError) || "Login service is not reachable");
        }.bind(this)
      });
    },

    _setBusy: function (bBusy) {
      this.getOwnerComponent().getModel("session").setProperty("/busy", bBusy);
    },

    _setSessionMessage: function (sMessage) {
      this.getOwnerComponent().getModel("session").setProperty("/message", sMessage);
    },

    _escapeODataString: function (sValue) {
      return String(sValue).replace(/'/g, "''");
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
