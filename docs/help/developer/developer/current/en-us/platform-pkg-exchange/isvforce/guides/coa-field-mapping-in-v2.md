---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f69eb1f31008ec56cb300594cf2bf0c0a213b6fec94a2c9349e401095c483e9c
title: Field Mapping in Channel Order App v2 and Later
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-field-mapping-in-v2.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-field-mapping-in-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd2c9f478ca83eff2914026df3256e84f3ef9278ae6ed6ab82d4ddaffb1c2f07
products:
  - AppExchange
---

# Field Mapping in Channel Order App v2 and Later

In Channel Order App (COA) v2, we retired some fields on the service order detail object. If you’re upgrading from v1.39 or earlier to v2 or later, the table shows how the retired fields map to new ones.

**note:** Field names are prefixed with CHANNEL_ORDERS__ unless otherwise noted.

## Fields

|Old Field (Retired)|New Field|Notes|
|-------------------|---------|-----|
|Application__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|Customer_Price__c|Customer_Price_Per_Month__c|Represents the product price per unit per month.|
|Fixed_Price__c|pc_Fixed_Price__c|Represents the fixed price of the product at the time the order was created.|
|Floor_Price__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|Estimated_SFDC_Price_Per_Month__c|SFDC_Price__c|Represents the total amount due to Salesforce based on the estimated value of the product.|
|Number_Of_Users_ISVforce__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|pc_Floor_Price__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|pc_PNR__c|PNR__c|Represents the percent net revenue of the product at the time the order was created.|
|pc_Pricing_Unit__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|pc_Product_ID__c|Product_ID__c|Represents the ID of the product.|
|Pricing_Type__c|pc_Pricing_Type__c|Represents the pricing model of the product.|
|Product_Line_Desc_Overridden__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|
|Special_Instructions__c|None|Field retired. This field doesn’t populate with data for orders created in COA v2 and later.|

