---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 673eb3f5f56bbf7d3d0a6501594e174db355c369386f406bf62785888a991233
title: Assortment Product List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_assortment_product_list_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assortment_product_list_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70e8c471232fd4e06f6d65a75a2619bca5287bb08aa161d7bf4212b2590a747a
products:
  - Consumer Goods
---
# Assortment Product List Output

Output representation of the assortment products, retail listing modules, and datatable column configuration for the specified assortment and internal organization unit.

## JSON Example

```
{
  "records": [
    {
      "recordId": "a0Axx0000000001AAA",
      "retailListingModuleId": "a0Cxx0000000001AAA",
      "retailListingModuleName": "Beverage Cooler Module",
      "assortmentProductId": "a0Bxx0000000001AAA",
      "productId": "01txx0000000001AAA",
      "computedFields": {
        "Product2.Name": "Cola 12pk"
      }
    }
  ],
  "retailListingModules": [
    {
      "id": "a0Cxx0000000001AAA",
      "name": "Beverage Cooler Module"
    }
  ],
  "columnConfig": [
    {
      "fieldApiName": "Product2.Name",
      "displayOrder": 1
    }
  ],
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`records`|[Assortment Product List Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assortment_product_list_record.md)[]|Stores the assortment products and assortment product listing modules.|68.0|
|`retailListingModules`|[Retail Listing Module](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_retail_listing_module.md)[]|Stores the retail listing modules associated with the assortment.|68.0|
|`columnConfig`|[Datatable Column Config](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_datatable_column_config.md)[]|Stores the datatable column configuration defined in the Assortment Product UI Config for the assortment.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
