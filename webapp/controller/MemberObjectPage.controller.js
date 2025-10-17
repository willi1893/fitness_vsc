sap.ui.define([
    "myfitness/fitnessvsc/controller/BaseController",
    "sap/ui/model/json/JSONModel"
], function (BaseController,
    JSONModel) {
    "use strict";

    return BaseController.extend("myfitness.fitnessvsc.controller.MemberObjectPage", {
        onInit: function (oEvent) {

            var oModel = new JSONModel({
                editable: false
            });
            this.getView().setModel(oModel, "editMode");

            this.getRouter().getRoute("midPage").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            this.getView().getModel("mainView").setProperty("/layout", "TwoColumnsMidExpanded");

            var oObjectPageLayout = this.byId("idMemberOverviewObjectPageLayout");
            var oObjectPageSection = this.byId("idMemberDetailsObjectPageSection");
            oObjectPageLayout.setSelectedSection(oObjectPageSection);

            var sObjectPath = "/zfs_i_member('" + oEvent.getParameter("arguments").memberId + "')";

            this.getView().bindElement({
                path: sObjectPath
            });

            console.log(oObjectPageLayout.getSections())
        },

        onEditButtonPress: function (oEvent) {
        	this._setEditMode(true);
        },

        onSaveButtonPress: function (oEvent) {

        },

        onCancelButtonPress: function (oEvent) {
        	this._setEditMode(false);
        },

        _setEditMode: function (bEdit) {
        	this.getView().getModel("editMode").setProperty( "/editable", bEdit );
        },
    });
});