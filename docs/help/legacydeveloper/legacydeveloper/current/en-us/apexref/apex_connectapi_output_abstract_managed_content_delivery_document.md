---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fdc6185f8418bd8e2d1f999347d00c65a4d39db6338536cc636a3f87f7327f75
title: ConnectApi.AbstractManagedContentDeliveryDocument
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_managed_content_delivery_document.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_delivery_document.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 157c6314ce74e399144681ab7b719aa6df02451f7b12d667863526d72e58674e
description: Managed content delivery document.
---
# ConnectApi.AbstractManagedContentDeliveryDocument

Managed content delivery document.

This class is abstract.

Superclass of:

- [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document.htm "Managed content in delivery scope.")
- [ConnectApi.ManagedContentDeliveryDocumentSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_summary.htm "Managed content delivery document summary.")

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| contentKey | String | Globally unique identifier (GUID) for the managed content. | 55.0 |
| contentType | [ConnectApi.​ManagedContent​TypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm "Managed content type.") | Type of managed content. | 55.0 |
| language | String | Language locale of the managed content. | 55.0 |
| managedContentId | String | ID of the managed content. | 55.0 |
| publishedDate | Datetime | Most recent publish date of the managed content. | 55.0 |
| resourceUrl | String | URL to the single content delivery resource. | 55.0 |
| title | String | Title of the managed content. | 55.0 |
| unauthenticatedUrl | String | Public URL for the managed content. | 55.0 |
| urlName | String | URL name of the managed content. | 55.0 |

#### See Also

- [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_collection.htm "Managed content delivery document collection.")