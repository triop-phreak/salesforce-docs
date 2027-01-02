---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5b0354a703834d635f146ef9c8558a8d0cf5db1e9153f08503092d745464bc6
title: Save Assortment Product List Module Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_save_assortment_prodt_list_mdl_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_save_assortment_prodt_list_mdl_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3e0524704397595e66a28f46806176bbb569a16fe07cce597a5407bad760b41
products:
  - Consumer Goods
---
# Save Assortment Product List Module Input

Input representation to create, update, or delete assortment products and assortment product listing modules.

## JSON Example

```
{
  "assortmentId": "a0Axx0000000001AAA",
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "records": [
    {
      "assortmentProdtListMdlId": "a0Dxx0000000001AAA",
      "assortmentProductId": "a0Bxx0000000001AAA",
      "retailListingModuleId": "a0Cxx0000000001AAA",
      "productId": "01txx0000000001AAA",
      "editedFields": {
        "Custom_Field__c": "Yes"
      }
    }
  ],
  "deleteAssortmentProductIds": [],
  "deleteAssortmentProdtListMdlIds": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assortmentId`|String|Stores the ID of the assortment for which to create, update, or delete assortment products.|Optional|68.0|
|`internalOrganizationUnitId`|String|Stores the ID of the internal organization unit.|Optional|68.0|
|`records`|[Save Assortment Product Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_save_assortment_product_record.md)[]|Stores the assortment product records to create or update.|Optional|68.0|
|`deleteAssortmentProductIds`|String[]|Stores the IDs of assortment products to delete.|Optional|68.0|
|`deleteAssortmentProdtListMdlIds`|String[]|Stores the IDs of assortment product listing modules to delete.|Optional|68.0|
