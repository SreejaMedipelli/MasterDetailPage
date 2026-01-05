sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/FilterType",
    "sap/ui/model/json/JSONModel"
],
function (Controller,Filter,FilterOperator,FilterType,JSONModel) {
    "use strict";

    return Controller.extend("nttadat.masterdetail.controller.View1", {
        onInit: function () {

        },
        onListPress:function(oEvent){
            var orderID = oEvent.getParameter("listItem").getBindingContext().getProperty("OrderID");
            var oFilter = new Filter("OrderID",FilterOperator.EQ,orderID);
            this.getView().byId("detailPageTable").getBinding("items").filter(oFilter,FilterType.Application);
            this.getSplitConObj().to(this.createId("detailPage"));
        },
        onItemPress:function(oEvent){
            var that = this;
            var productId = oEvent.getSource().getBindingContext().getProperty("ProductID");
            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/Products("+ productId +")", {
                success:function(oData){
                var obj = new JSONModel(oData);
                that.getView().byId("productForm").setModel(obj);
                that.getSplitConObj().to(that.createId("productPage"));
            },error:function(oError){
                console.log(oError);
            }})
        },

        getSplitConObj:function()
        {
            var result = this.byId("spiltContainer");
            return result;
        },
        onPrductBack:function(){
            this.getSplitConObj().backDetail();
        }
        
    });
});
 