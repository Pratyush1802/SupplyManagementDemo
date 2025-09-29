sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/ui/core/Fragment",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
    "sap/ui/model/FilterType",
    "sap/ui/model/Sorter"
 
], (Controller,Fragment,MessageBox,MessageToast,Filter,FilterOperator,FilterType,Sorter) => {
    "use strict";

    return Controller.extend("supplyinfobank.controller.Bank_View1", {
        onInit() {
            
            var oViewModel = new sap.ui.model.json.JSONModel({
                    Banks: 0 // Initial sort state
                });
                this.getView().setModel(oViewModel, "appView");

            	
        },
         onCreate(){
                var Account=this.getView().byId("BankAcc").getValue();
                var Bank=this.getView().byId("Bank").getValue();
                var control=this.getView().byId("Bankckey").getValue();
                var AccHolder=this.getView().byId("AccHold").getValue();
                var  SwiftBic=this.getView().byId("Swbic").getValue();
                var  Bnkey=this.getView().byId("BnKey").getValue();
                var  Currency=this.getView().byId("Currency").getValue();
                var oModel = this.getView().getModel();
             var oContext = oModel.bindList("/Banks").create({
            "Account": Account,
            "Bank": Bank,
            "control" : control,
            "AccHolder" : AccHolder,
            "SwiftBic": SwiftBic ,
            "Bnkey": Bnkey,
            "Currency":Currency

        });
            oContext.created().then(() => {
                    MessageBox.success("Details Added Successfully");
                    this.getView().byId("BankAcc").setValue(null);
                    this.getView().byId("Bank").setValue(null);
                    this.getView().byId("Bankckey").setValue(null);
                    this.getView().byId("AccHold").setValue(null);
                    this.getView().byId("Swbic").setValue(null);
                    this.getView().byId("BnKey").setValue(null);
                    this.getView().byId("Currency").setValue(null);
                }).catch((err) => {
                     MessageBox.error("Error adding details" +err);
            });
        },
        // onRefresh : function () {
		// 	var oBinding = this.byId("bankTable").getBinding("items");

		// 	if (oBinding.hasPendingChanges()) {
		// 		MessageBox.error(this.getText("refreshNotPossibleMessage"));
		// 		return;
		// 	}
		// 	oBinding.refresh();
		// 	MessageToast.show(this.getText("refreshSuccessMessage"));
		// },
       onSort: function () {
    var oView = this.getView(),
        aStates = [undefined, "asc", "desc"],
        aStateTextIds = ["sortNone", "sortAscending", "sortDescending"],
        oAppViewModel = oView.getModel("appView");

    if (!oAppViewModel) {
        console.error("Model 'appView' not found on the view.");
        return;
    }

    var iOrder = oAppViewModel.getProperty("/Banks") || 0;
    iOrder = (iOrder + 1) % aStates.length;
    var sOrder = aStates[iOrder];

    oAppViewModel.setProperty("/Banks", iOrder);
    oView.byId("bankTable").getBinding("items")
        .sort(sOrder && new sap.ui.model.Sorter("AccHolder", sOrder === "desc"));

    var sMessage = this._getText("sortMessage", [this._getText(aStateTextIds[iOrder])]);
    sap.m.MessageToast.show(sMessage);
},

       onActionPress(oEvent) {
    var oButton = oEvent.getSource();
    var oContext = oButton.getBindingContext();
    this._oSelectedContext = oContext;

    if (!this._oActionSheet) {
        Fragment.load({
            id:this.getView().getId(),
            name:"supplyinfobank.view.ActionSheet",
            controller:this
        }).then(function(oActionSheet){
            this._oActionSheet=oActionSheet;
            this.getView().addDependent(this._oActionSheet);
            this._oActionSheet.openBy(oButton);
        }.bind(this));
    }
            else{
                this._oActionSheet.openBy(oButton);
            }
        },
        onDeletePress : function() {
    var oContext = this._oSelectedContext;
    var sBanksId = oContext.getProperty("ID");
    MessageBox.confirm("Are you sure you want to delete this book with ID:" + sBanksId + "?", {
        actions: [MessageBox.Action.YES, MessageBox.Action.NO],
        onClose: function(oAction) {
            if (oAction === MessageBox.Action.YES) {
                // Code to delete the book using Series
                oContext.delete("$direct").then(function() {
                    MessageBox.success("Banks ID :" + sBanksId + " deleted successfully.");
                }).catch(function(oError) {
                    MessageBox.error("Error deleting series ID :" + sBanksId + "." + oError.message+"please try again later...");
                });
            }
        }
    });
},      

//Controller for Withholding tax ....


onCreateTax: function () {
  if (!this._oTaxDialog) {
    this._oTaxDialog = sap.ui.xmlfragment("supplyinfobank.view.TaxCreateDialog", this);
    this.getView().addDependent(this._oTaxDialog);
  }

  // Create empty model for new entry
  var oNewTaxModel = new sap.ui.model.json.JSONModel({
    WTaxCode: "",
    WHtaxCountry: "",
    WHtaxType: "",
    WJtaxCode: "",
    Liable: "",
    RecipientType: "",
    Currencyy: ""
  });

  this._oTaxDialog.setModel(oNewTaxModel, "newTaxModel");
  this._oTaxDialog.open();
},

onSaveNewTax: function () {
  const oTable = this.getView().byId("taxTable");
  const oBinding = oTable.getBinding("items");
  const oNewTaxData = this._oTaxDialog.getModel("newTaxModel").getData();

  // Optional: Convert boolean or other fields to expected format
  oNewTaxData.Liable = !!oNewTaxData.Liable;

  // Create entry in the model
  oBinding.create(oNewTaxData, {
    groupId: "default", // Ensure it's part of the batch
    success: () => {
      sap.m.MessageToast.show("Tax entry created.");
    },
    error: (_oError) => {
      sap.m.MessageBox.error("Failed to create tax entry.");
    }
  });

  // Submit the batch to persist changes
  this.getView().getModel().submitBatch("default");

  this._oTaxDialog.close();
},
onCancelTaxDialog: function () {
  this._oTaxDialog.close();
},
onSearch : function () {
			var oView = this.getView(),
				sValue = oView.byId("searchField").getValue(),
				oFilter = new Filter("WTaxCode", FilterOperator.Contains, sValue);

			oView.byId("taxTable").getBinding("items").filter(oFilter, FilterType.Application);
		},
    onSearch1 : function () {
			var oView = this.getView(),
				sValue = oView.byId("searchField3").getValue(),
				oFilter = new Filter("Currency", FilterOperator.Contains, sValue);

			oView.byId("bankTable").getBinding("items").filter(oFilter, FilterType.Application);
		},
        onEmailPress: function (oEvent) {
  var sEmail = oEvent.getSource().getText();
  sap.m.URLHelper.triggerEmail(sEmail, "Support Request", "");
        },

onDelete: function () {
    var oSelected = this.byId("taxTable").getSelectedItem();

    if (!oSelected) {
        MessageBox.warning("Please select a row to delete.");
        return;
    }

    var oContext = oSelected.getBindingContext();

    if (!oContext) {
        MessageBox.error("Unable to retrieve binding context.");
        return;
    }

    var sWTaxCode = oContext.getProperty("WTaxCode");
    var oBundle = this.getView().getModel("i18n").getResourceBundle();

    MessageBox.confirm("Are you sure you want to delete WTaxCode: " + sWTaxCode + "?", {
        actions: [MessageBox.Action.YES, MessageBox.Action.NO],
        onClose: function (oAction) {
            if (oAction === MessageBox.Action.YES) {
                oContext.delete().then(function () {
                    MessageToast.show(oBundle.getText("deletionSuccessMessage", [sWTaxCode]));
                }).catch(function (oError) {
                    if (oError.canceled) {
                        MessageToast.show(oBundle.getText("deletionRestoredMessage", [sWTaxCode]));
                        return;
                    }
                    MessageBox.error("Error deleting: " + oError.message + " (WTaxCode: " + sWTaxCode + ")");
                });
            }
        }
    });
},
onEditTax: function () {
  const oTable = this.getView().byId("taxTable");
  const aSelectedItems = oTable.getSelectedItems();

  if (aSelectedItems.length !== 1) {
    sap.m.MessageBox.warning("Please select exactly one tax entry to edit.");
    return;
  }

  const oSelectedItem = aSelectedItems[0];
  const oContext = oSelectedItem.getBindingContext();
  const oSelectedData = oContext.getObject();

  // Create dialog if not already created
  if (!this._oEditTaxDialog) {
    this._oEditTaxDialog = sap.ui.xmlfragment("supplyinfobank.view.EditTagDialog", this);
    this.getView().addDependent(this._oEditTaxDialog);
  }

  // Set model with selected data
  const oEditTaxModel = new sap.ui.model.json.JSONModel(Object.assign({}, oSelectedData));
  this._oEditTaxDialog.setModel(oEditTaxModel, "editTaxModel");
  this._oEditTaxDialog.setBindingContext(oContext); // Keep original context for update
  this._oEditTaxDialog.open();
},
onSaveTax: function () {
  const oDialog = this._oEditTaxDialog;
  const oModel = this.getView().getModel();
  const oContext = oDialog.getBindingContext();
  const oUpdatedData = oDialog.getModel("editTaxModel").getData();

  // Optional: Format fields
  oUpdatedData.Liable = !!oUpdatedData.Liable;

  // Update the context
  oContext.setProperty("WTaxCode", oUpdatedData.WTaxCode);
  oContext.setProperty("WHtaxCountry", oUpdatedData.WHtaxCountry);
  oContext.setProperty("WHtaxType", oUpdatedData.WHtaxType);
  oContext.setProperty("WJtaxCode", oUpdatedData.WJtaxCode);
  oContext.setProperty("Liable", oUpdatedData.Liable);
  oContext.setProperty("RecipientType", oUpdatedData.RecipientType);
  oContext.setProperty("Currencyy", oUpdatedData.Currencyy);

  // Submit batch
  oModel.submitBatch("default");

  sap.m.MessageToast.show("Tax entry updated.");
  oDialog.close();
},
onCancelEditTaxDialog: function () {
  this._oEditTaxDialog.close();
}

    });
});
  