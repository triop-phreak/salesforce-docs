---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdc07d3479c6796eb44c753ccf98202f1e43e18559e6c30a54a30697e2823c59
title: Search Interactions DMO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_interactions_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_interactions_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f671d5eed05e953345d82b95bd3dbd925345e4f388facdaff2561728ebd75860
description: The Search Interactions DMO is a Data Cloud data model object (DMO) for a specific interaction on a search result, such as clicks, hovers, and attachments.
products:
  - Cross Cloud
release: "264"
---
# Search Interactions DMO

The Search Interactions DMO is a Data Cloud data model object (DMO) for a specific interaction on a search result, such as clicks, hovers, and attachments.

## Object API Name

`SASearchInteractions_dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Interaction ID

## Relationships

    
| Object | Field | Cardinality | Related Object | Related Field |
| --- | --- | --- | --- | --- |
| Article Interaction per Search Feature | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |
| Article Interactions by Type per Article | Interaction Type | Many To One  (N:1) | Search Interactions DMO  | Interaction Type |
| Cases Closed by Interaction | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |
| Daily Article Interactions per Feature | Date | Many To One (N:1) | Search Interactions DMO | Interaction Date |
| Interactions per Article | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |
| Interactions per Search Feature | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |
| Mean Reciprocal Rank by Article | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |
| MRR by Article per Platform | Interaction Type | Many To One (N:1) | Search Interactions DMO  | Interaction Type |

## All Fields

   
| Field Name | Field API Name | Description | Data Type |
| --- | --- | --- | --- |
| Data Source | `DataSource__c` | A reference ID for the logical name for a system that is the source of records identified by external record ID. | Text |
| Data Source Object | `DataSourceObject__c` | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | Text |
| Interaction Date | `InteractionDate__c` | The date when the user interacted with the result. | DateTime |
| Interaction ID | `InteractionId__c` | A unique ID used as the primary key for the Search Interactions DMO. | Text |
| Interaction Type | `InteractionType__c` | The type of interaction, such as hover or click. | Text |
| Internal Organization | `InternalOrganization__c` | A reference ID to the business unit or other internal organization that owns the business account. | Text |
| Number of Interactions | `NumberOfInteractions__c` | The number of interactions on the result. | Number |
| Organization ID | `OrganizationId__c` | A reference ID for the organization the search was conducted in. | Text |
| Result ID | `ResultId__c` | A reference ID for the result the interaction was on. | Text |
| Time of Query | `TimeOfQuery__c` | The time when the query was searched. | Text |