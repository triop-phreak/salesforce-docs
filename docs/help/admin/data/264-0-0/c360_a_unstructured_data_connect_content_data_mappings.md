---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9801e2142dc0e6adf7d9d9461bba79a6a8fe6fb7d9359daf173e8d9b5e70a4c6
title: Content Object Data Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstructured_data_connect_content_data_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_data_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dbb2379c863856a771effd814f4b89bfb69c3996f4e639017866c86e24dc6f1
description: Content data streams enable you to upload and ingest files that you’ve attached to Knowledge objects. Manually map the listed fields of the Content Document and Content Document Link objects to DMOs in Data 360.
products:
  - Data 360
release: "264"
---
# Content Object Data Mappings

Content data streams enable you to upload and ingest files that you’ve attached to Knowledge objects. Manually map the listed fields of the Content Document and Content Document Link objects to DMOs in Data 360.

## Content Version

DMO Object API Name: ContentVersion\_\_dlm

Select all fields when you create the data stream. Required mappings happen automatically.

## Content Document

This table lists required field mappings for the Content Document DLO. DMO Object API Name: `ssot_ContentDocument__dlm`

   
| DLO FIELD LAbel | Description | DMO Field API Name | DMO Field label |
| --- | --- | --- | --- |
| `LatestPublishedVersionId` | The ID of the latest document version (ContentVersion) | `ssot__LatestPublishedVersionId__c` | Latest Published Version |
| `ContentDocumentId` | The ID of the content document | ssot\_\_ContentDocumentId\_\_c | Content Document Id |

## Content Document Link

This table lists required field mappings for the Content Document Link DLO. DMO Object API Name: `ContentDocumentRelationship__dlm`

   
| DLO FiEld Label | Description | DMO Field API Name | DMO Field label |
| --- | --- | --- | --- |
| `ContentDocumentLinkId` | Primary key | `ssot__Id__c` | Content Document Relationship Id |
| `ContentDocumentId` | The ID of the content document | `ssot__ContentDocumentId__c` | Content Document |
| `LinkedEntityId` | The ID of the linked object. Can include Chatter users, groups, records (any that support Chatter feed tracking including custom objects), and Salesforce CRM Content libraries | `ssot__RelatedItemId__c` | Related Item |
| `LastModifiedDate__c` | The last modified data time | `ssot__LastModifiedDate__c` | Last Modified Date |

#### See Also

- [_Salesforce Help_: Map a Custom DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&release=264.0.0&type=5 "Data mapping relates Data Lake Object (DLO) fields to Data Model Object (DMO) fields, paving the way for unifying your source data into a single standardized Customer 360 data model.")