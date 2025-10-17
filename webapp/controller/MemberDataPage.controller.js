sap.ui.define([
	'sap/ui/core/Fragment',
	'sap/ui/core/mvc/Controller',
	'sap/ui/model/json/JSONModel'
], function (
	Fragment,
	Controller,
	JSONModel
) {
	"use strict";

	return Controller.extend("myfitness.fitnessvsc.controller.MemberDataPage", {
		onInit: function (oEvent) {

			var oJasonModel = new JSONModel( {
				editable : false
			});

			this.getView().setModel(oJasonModel, "editMode");
		},

		onEditButtonPress: function (oEvent) {
			this._toggleButtonsAndView(true);
		},

		onSaveButtonPress: function (oEvent) {

		},

		onCancelButtonPress: function (oEvent) {
			this._toggleButtonsAndView(false);
		},

		_toggleButtonsAndView: function (bEdit) {

			var oData = this.getView().getModel("editMode").getData();
			oData.isEditable = !oData.isEditable;

		},
	});
});