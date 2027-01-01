---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6735d676fb8585b1809e392c58473fb345d5a8905bc567f6ae619be7001119f3
title: Search Queries DMO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_queries_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_queries_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f061a49014fa6a14decb4b3620337e5cb5cb1018207618a91cd73c684b0568f7
description: The Search Queries DMO is a Data Cloud data model object (DMO) for a specific search query, such as the date of the query and the number of results the query found.
products:
  - Cross Cloud
release: "264"
---
# Search Queries DMO

The Search Queries DMO is a Data Cloud data model object (DMO) for a specific search query, such as the date of the query and the number of results the query found.

## Object API Name

`SASearchQueries_dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Query ID

## Relationships

    
| Object | Field | Cardinality | Related Object | Related Field |
| --- | --- | --- | --- | --- |
| Daily Interactions per Query | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Daily Most Searched Queries | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Interactions per Query | Query Text (100 chars) | Many To One (N:1) | Search Queries DMO  | Query Text (100 chars) |
| Interactions per Query | Query ID | Many To One  (N:1) | Search Queries DMO  | Query ID |
| Most Searched Queries | Query Text (100 chars) | Many To One (N:1) | Search Queries DMO  | Query Text (100 chars) |
| MRR by Article per Platform | Platform | Many To One (N:1) | Search Queries DMO  | Platform |
| Number of Daily Queries per Platform | Date | Many To One (N:1) | Search Queries DMO  | Query Date |
| Number of Daily Queries per Platform | Platform | Many To One (N:1) | Search Queries DMO  | Platform |
| Query Interaction Insights | Date | Many To One (N:1) | Search Queries DMO  | Query Date |
| Query Result Insights | Date | Many To One (N:1) | Search Queries DMO  | Query Date |
| Search Answers Daily Frequency | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Search Answers Frequency | Query | Many To One (N:1) | Search Queries DMO | Query Text |

## All Fields

   
| Field Name | Field API Name | Description | Data Type |
| --- | --- | --- | --- |
| Data Source | `DataSource__c` | A reference ID for the logical name for a system that is the source of records identified by external record ID. | Text |
| Data Source Object | `DataSourceObject__c` | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | Text |
| Internal Organization | `InternalOrganization__c` | A reference ID to the business unit or other internal organization that owns the business account. | Text |
| Number of Results | `NumberOfResults__c` | The number of results returned for the query.  | Number |
| Organization ID | `OrganizationId__c` | A reference ID for the organization the search was conducted in.   | Text |
| Page Object | `PageObject__c` | The page that the search originated on.  | Text |
| Page Object Type | `PageObjectType__c` | The type of page that the search originated on, such as Account or Case. | Text |
| Platform | `Platform__c` | The platform where the query originated, such as Experience Cloud.  | Text |
| Query Date | `QueryDate__c` | The date when the query was searched.  | Date |
| Query ID | `QueryId__c` | A unique ID used as the primary key for the Search Queries DMO. | Text |
| Query Text (100 chars) | `QueryText__c` | The first 100 characters of the query.  | Text |
| Search Object Scope | `SearchObjectScope__c` | The specific object that the search is scoped to.  | Text |
| Time of Query  | `TimeOfQuery__c` | The time when the query was searched.  | DateTime |

## Search Analytics User Insights Relationships and Fields

These additional relationships are available when your org includes user data in Search Analytics.

    
| Object | Field | Cardinality | Related Object | Related Field |
| --- | --- | --- | --- | --- |
| Daily Impressions per User | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Daily Interactions per User | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Daily Queries per User | Date | Many To One (N:1) | Search Queries DMO | Query Date |
| Daily Users | Date | Many To One (N:1) | Search Queries DMO | Query Date |

These additional fields are available when your org includes user data in Search Analytics.

   
| Field Name | Field API Name | Description | Data Type |
| --- | --- | --- | --- |
| User Id | UserId\_\_c | The ID of the user who performed the search query. | Text |
| User License | UserLicense\_\_c | The User License associated with the profile of the user who performed the search query. | Text |