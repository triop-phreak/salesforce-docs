---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4497b71f41eb375fa091b0a538797a81fa5ee02201e5e643284a54090718d827
title: Context Mapping Extraction Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-context-mapping-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-context-mapping-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74adbb448b7623e15beedaeef21932526e36736658276c406d57ff26a1d1509e
products:
  - Salesforce Contracts
---

# Context Mapping Extraction Resources

Manage custom mappings used in the extraction flow of documents before their fields are sent for extraction. Use the Extraction Context Mapping resource to map extracted field values to their own set of custom fields relevant to their contract types and business cases.

Available resource is:

|Resource|Description|
|--------|-----------|
|[`/connect/clm/extraction-context-mappings` (POST)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mapping.md)|Create extraction context-mapping details that show how extracted data is associated with Salesforce fields.|
|[`/connect/clm/extraction-context-mappings/${contextUseCaseMappingId}` (DELETE, GET, PATCH)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mappings-get-delete-patch.md)|Delete extraction context mapping details based on the specified context use case mapping ID. Get extraction context mapping details based on the specified context use case mapping ID. Update extraction context mapping details based on the specified context use case mapping ID.|

-   **[Extraction Context Mapping (POST)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mapping.md)**  


    Create extraction context-mapping details that show how extracted data is associated with Salesforce fields.

-   **[Extraction Context Mappings (DELETE, GET, PATCH)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mappings-get-delete-patch.md)**  


    Delete extraction context mapping details based on the specified context use case mapping ID. Get extraction context mapping details based on the specified context use case mapping ID. Update extraction context mapping details based on the specified context use case mapping ID.


