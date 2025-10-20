sap.ui.define([
  "myfitness/fitnessvsc/controller/BaseController",
  "sap/ui/model/json/JSONModel"
], function (
  BaseController,
  JSONModel
) {
  "use strict";

  return BaseController.extend("myfitness.fitnessvsc.controller.MemberDataCreate", {

    onInit: function () {

      var oModel = new JSONModel({
        editable: false
      });
      this.getView().setModel(oModel, "editMode");

      this.getRouter().getRoute("createMemberData").attachPatternMatched(this._onObjectMatched, this);
    },

    _onObjectMatched: function (oEvent) {
      this.getView().getModel("mainView").setProperty("/layout", "TwoColumnsMidExpanded");
      this.getView().getModel("editMode").setProperty("/editable", true);

      var oModel = this.getView().getModel();
      var oNewMemberData = oModel.createEntry("/zfs_i_member", {
        properties: {
          FirstName: "Neues",
          LastName: "Mitglied"
        }
      });
      this.getView().setBindingContext(oNewMemberData);
    },

    onSaveMemberDataCreatePress: function (oEvent) {
      var oModel = this.getView().getModel();

      if (oModel.hasPendingChanges()) {
        oModel.submitChanges({
          success: function () {
            // Handle success
            sap.m.MessageToast.show("Member data created successfully");
            this.getRouter().navTo("beginPage");
            this.getView().getModel("mainView").setProperty("/layout", "OneColumn");            
          }.bind(this),
          error: function () {
            // Handle error
            sap.m.MessageToast.show("Error creating member data");
          }
        });
      }
    },

    onCancelMemberDataCreatePress: function (oEvent) {
      var oModel = this.getView().getModel();
      oModel.resetChanges();
      this.getRouter().navTo("beginPage");
      this.getView().getModel("mainView").setProperty("/layout", "OneColumn");      
    }
  });
});