sap.ui.define([
  "myfitness/fitnessvsc/controller/BaseController"
], function (
  Controller
) {
  "use strict";

  return Controller.extend("myfitness.fitnessvsc.controller.MidPage", {

    onInit: function () {
      var oRouter = this.getRouter();
      oRouter.getRoute("midPage").attachMatched(this._onObjectMatched, this);

      var oModel = this.getOwnerComponent().getModel();
      oModel.attachRequestSent(function (oEvent) {
        this.getView().setBusy(true);
      }, this);
      oModel.attachRequestCompleted(function (oEvent) {
        this.getView().setBusy(false);
      }, this);

    },

    _onBindingChange: function () {
/*      var oView = this.getView();
      var oElementBinding = oView.getElementBinding();
      //Willi
      if (!oElementBinding.getBoundContext()) {
        this.getRouter().getTargets().display("notFound"); 
        this.getOwnerComponent().oListSelector.clearMasterListSelection();
        return;
      }
      var sPath = oElementBinding.getPath();
      this.getOwnerComponent().oListSelector.selectAListItem(sPath);
      */
    },

    _bindView: function (sObjectPath) {
      var oView = this.getView();

      this.getView().bindElement({
        path: sObjectPath,
        events: {
          change: this._onBindingChange.bind(this),
          dataRequested: function () {
            oView.setBusy(true);
          },
          dataReceived: function () {
            oView.setBusy(false);
          }
        }
      });
    },

    _onObjectMatched: function (oEvent) {
      this.getView().getModel("mainView").setProperty("/layout", "TwoColumnsMidExpanded");
      var sObjectPath =
        "/zfs_i_member('" + oEvent.getParameter("arguments").memberId + "')";
      this._bindView(sObjectPath);
    },

    onNavBack: function () {
      this.getView().getModel("mainView").setProperty("/layout", "OneColumn");
    }
  });
});