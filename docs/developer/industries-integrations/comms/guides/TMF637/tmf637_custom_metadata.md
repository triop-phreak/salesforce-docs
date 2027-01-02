---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3496d81b1ddb1a249cb811ca7892a0604bd31791e998b802b5d20129e03dae8
title: Custom Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/tmf637_custom_metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf637_custom_metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6285c0b031a6df5357e99c530cce1f3b5a37cb572f69c2659ee198b19a0f51d7
products:
  - Communications
---
# Custom Metadata

Get to know the custom metadata components for TMF637 API resources. Custom Metadata types enable you to create your own setup objects with records as metadata rather than data.

**note:** - After an upgrade, ensure the `Value` and `Default Value`field values are updated as per the values in these tables. If any of the values aren't updated automatically, manually update the values as per the corresponding values in the table.
- If any customer wants to restrict the OOB values available for the API, then `Default Value` field must be updated with the respective values. Because, the value of the `Default Value` field is takes precedence over the `Value` field value. We do not recommend changing the values of these two fields to different values.

| MetaDataName            | Description                                                                                        | Default value                     | Included in the CME managed package |
| ----------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------- | ----------------------------------- |
| TMForumProductMethods   | This is the metadata used to define available methods for Product Inventory API                    | GET                               | Yes                                 |
| TMForumProductVIPName   | This VIP is invoked by the GET Product Inventory API . Refer TMF extension guide for modifications | tmf_TMForumProduct                | Yes                                 |
| TMForumProductRequestDR | To get salesforce field mapped to tmf field                                                        | TMFTMForumTransformProductRequest | Yes                                 |
| TMForumEnablePageInfo   | If value is set to true PageInfo and PageSize will be enabled in the response                      | TRUE                              | Yes                                 |
| TMForumREPageSize       | The API applies the set limit to query the related entities of primary entity                      | 2000                              | Yes                                 |
| TMForumPageSize         | The API applies the set page limit to query the primary entity                                     | 50                                | Yes                                 |
