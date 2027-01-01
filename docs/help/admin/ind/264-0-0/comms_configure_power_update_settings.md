---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e82d938a041c24ce4b2c3a95c2c4a45b3f5ff0e72d21ada9b97ada724adc3f44
title: Configure Power Update Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_power_update_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_power_update_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1940e706ea521bb6c5d0f4c0c8547429c0f49038b5844863f09375183709d7df
description: You configure Power Update settings from the Field Settings custom setting.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Power Update Settings

You configure Power Update settings from the Field Settings custom setting.

The following is a list of some commonly used field settings:

- PricebookEntryId.Product2id.Name
- Quantity
- PricebookEntryId.Product2id.Family
- PricebookEntryId.Product2id.vlocity\_cmt\_\_Type\_\_c
- PricebookEntryId.Product2id.vlocity\_cmt\_\_SubType\_\_c
- PricebookEntryId.Product2id.ProductCode
- PricebookEntryId.UseStandardPrice
- PricebookEntryId.UnitPrice
- PricebookEntryId.vlocity\_cmt\_\_RecurringPrice\_\_c
- vlocity\_cmt\_\_OneTimeTotal\_\_c
- vlocity\_cmt\_\_OneTimeManualDiscount\_\_c
- vlocity\_cmt\_\_RecurringManualDiscount\_\_c
- vlocity\_cmt\_\_ServiceAccountId\_\_c
- vlocity\_cmt\_\_BillingAccountId\_\_c
- PricebookEntryId.IsActive
- PricebookEntryId.Product2id.CanUseQuantitySchedule
- PricebookEntryId.Product2id.QuantityScheduleType
- PricebookEntryId.Product2id.QuantityInstallmentPeriod
- PricebookEntryId.Product2id.NumberOfQuantityInstallments
- PricebookEntryId.Product2id.CanUseRevenueSchedule
- PricebookEntryId.Product2id.RevenueScheduleType
- PricebookEntryId.Product2id.RevenueInstallmentPeriod
- PricebookEntryId.Product2id.NumberOfRevenueInstallments
- LastModifiedDate
- vlocity\_cmt\_\_LineNumber\_\_c

To configure Power Update settings:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Field Settings, click **Manage**.
4. Next to any of the setting names, click **Edit**.
    
    ![Figure is described in the next step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldsettingsedit_powerupdate_producttype.jpg)
5. Enter the following information:
    
    - **Name** is any string that names the setting object. Use this name to reference the custom setting in Apex.
    - **Feature** is one of three options:
        
        - BulkEdit.RecordSet creates a column name in the Records panel in Power Update.
        - BulkEdit.QuerySet creates an option in the Query panel picklist in Power Update.
        - BulkEdit.EditSet creates an option in the Edit panel in Power Update.
    - **Field Name** is the name of the field to update. When looking up from one table to another, you must use the format object.fieldname, for example, **PricebookEntryId.product2id.vlocity\_cmt\_\_Type\_\_c**.
        
        In this example, Power Update starts in the line item table and fetches the PricebookEntryId value in this table. From the PricebookEntry table, using this ID, Power Update fetches the product2id value. Using the product2id, Power Update locates the product in the product2 table. After the product is identified, Power Update fetches the product type that uses the custom field vlocity\_cmt\_\_Type\_\_c.
    - **Is Editable** is not used in Power Update settings.
    - **Inclusion** is not used in Power Update settings.
    - **Object Name** is the name of the line item object to update. It is usually one of the following objects:
        
        - OpportunityLineItem
        - OrderLineItem
        - QuoteLineItem
    - **Sequence** specifies the field sequence display.