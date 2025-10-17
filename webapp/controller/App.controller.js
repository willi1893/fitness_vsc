sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], (BaseController, JSONModel) => {
  "use strict";

  return BaseController.extend("myfitness.fitnessvsc.controller.App", {
    onInit() {

      var oViewModel = new JSONModel({
        layout: "OneColumn"
      });

      this.getView().setModel(oViewModel, "mainView");
    }
  });
});