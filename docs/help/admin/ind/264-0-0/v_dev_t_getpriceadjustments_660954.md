---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9f1ae4dffcc3eeb5a24f16a2b9c53f7d895710e221e12c000183b7ffbb60de
title: GetPriceAdjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getpriceadjustments_660954.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getpriceadjustments_660954.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02be30ed3b98e48b6ca4cd6edd119ce6dfe2507e8556439fa8ad35462cfd16de
description: Retrieves all price adjustments.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetPriceAdjustments

Retrieves all price adjustments.

You can get all price adjustment details that are:

- Specific to an order, account, contract, or asset
- Specific to a promotion status, including all, active, canceled, or expired
- Specific to a charge type, either one-time, recurring, or adjustment
- Specific to a subtype, such as standard, fee, or penalty, when used with a charge type
- Specific to an asset status, either active or canceled
- Specific to a start date or end date

The output returns a list of price adjustment sObject records that satisfy the input conditions.

**Interface**

VlocityOpenInterface

**Sample Code**

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Get Price Adjustments for an Order

```
String getPriceAdjustments = CustomSettingsUtilities.getCustomClassImplemenationName('GetPriceAdjDetails');
Type t = Type.forName(getPriceAdjustments);
Map<String, Object> priceAdjInput = new Map<String, Object>();
Map<String, Object> priceAdjOuput = new Map<String, Object>();
if (t != null) {
   VlocityOpenInterface getPriceAdjustmentsImpl = (VlocityOpenInterface)t.newInstance();
   priceAdjInput.put('objectId', '80141000001ChUE');
   getPriceAdjustmentsImpl.invokeMethod('getPriceAdjustmentDetails',priceAdjInput, priceAdjOuput, null);
   Logger.dbg('Price Adjustment records '+ priceAdjOuput.get('priceAdjustmentRecords'));
}
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Get All Pricing Adjustments of Type Adjustment for an Order (Filter by Recurring/Nonrecurring Price)

```
String getPriceAdjustments = CustomSettingsUtilities.getCustomClassImplemenationName('GetPriceAdjDetails');
Type t = Type.forName(getPriceAdjustments);
Map<String, Object> priceAdjInput = new Map<String, Object>();
Map<String, Object> priceAdjOuput = new Map<String, Object>();
if (t != null) {
   VlocityOpenInterface getPriceAdjustmentsImpl = (VlocityOpenInterface)t.newInstance();
   priceAdjInput.put('objectId', '80141000001ChUE');
   priceAdjInput.put('chargeTypeFilter', 'Adjustment');
   getPriceAdjustmentsImpl.invokeMethod('getPriceAdjustmentDetails',priceAdjInput, priceAdjOuput, null);
   Logger.dbg('Price Adjustment records '+ priceAdjOuput.get('priceAdjustmentRecords'));
}
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Get All Price Adjustments for Canceled Promotions (Filter by Expired/Active)

```
String getPriceAdjustments = CustomSettingsUtilities.getCustomClassImplemenationName('GetPriceAdjDetails');
Type t = Type.forName(getPriceAdjustments);
Map<String, Object> priceAdjInput = new Map<String, Object>();
Map<String, Object> priceAdjOuput = new Map<String, Object>();
if (t != null) {
   VlocityOpenInterface getPriceAdjustmentsImpl = (VlocityOpenInterface)t.newInstance();
   priceAdjInput.put('objectId', '80141000001ChUE');
   priceAdjInput.put('appliedPromoStatusFilter','Canceled');
   getPriceAdjustmentsImpl.invokeMethod('getPriceAdjustmentDetails',priceAdjInput, priceAdjOuput, null);
   Logger.dbg('Price Adjustment records '+ priceAdjOuput.get('priceAdjustmentRecords'));
}
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Get All Price Adjustments, Get All Recurring Charges for a Specific Period and All Nonrecurring Charges with a Start Date During That Period

```
String getPriceAdjustments = CustomSettingsUtilities.getCustomClassImplemenationName('GetPriceAdjDetails');
Type t = Type.forName(getPriceAdjustments);
Map<String, Object> priceAdjInput = new Map<String, Object>();
Map<String, Object> priceAdjOuput = new Map<String, Object>();
if (t != null) {
   VlocityOpenInterface getPriceAdjustmentsImpl = (VlocityOpenInterface)t.newInstance();
   priceAdjInput.put('objectId', '80141000001ChUE');
   input.put('startDateForChargeType', '2017-04-02T04:44:04.928Z');
   input.put('endDateForChargeType','2017-07-21T04:44:04.928Z');
   getPriceAdjustmentsImpl.invokeMethod('getPriceAdjustmentDetails',priceAdjInput, priceAdjOuput, null);
   Logger.dbg('Price Adjustment records '+ priceAdjOuput.get('priceAdjustmentRecords'));
}
```

**Related Implementations**

DefaultGetPriceAdjDetailsImplementation