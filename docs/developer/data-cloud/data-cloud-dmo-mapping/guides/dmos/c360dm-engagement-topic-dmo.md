---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9eba216f667752795e86eac85b813b54ed5bb4e96d9b197329766d766103fc
title: Engagement Topic DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-engagement-topic-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-engagement-topic-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0b1f00f1d7f19b8c39436bc2a41c31547852004126a2a2c1a1c24d38c33cc8
products:
  - Data 360
---
# Engagement Topic DMO

The Engagement Topic DMO represents the topics discussed by a customer and other attendees during an engagement. An engagement can have multiple topics, such as campaigns, promotions, opportunities, and tasks.

## Object API Name

`ssot__EngagementTopic__dlm`

## Category

Engagement

## Primary Subject Area

Engagement

## Primary Key

Engagement Topic Id

(`ssot__Id__c`)

## Relationships

| Object           | Field      | Cardinality     | Related Object                | Related Field                    |
| ---------------- | ---------- | --------------- | ----------------------------- | -------------------------------- |
| Engagement Topic | Engagement | ManyToOne (N:1) | Email Engagement              | Email Engagement ID              |
| Engagement Topic | Engagement | ManyToOne (N:1) | Device Application Engagement | Device Application Engagement ID |
| Engagement Topic | Engagement | ManyToOne (N:1) | Message Engagement            | Message Engagement ID            |
| Engagement Topic | Campaign   | ManyToOne {N:1) | Campaign                      | ID                               |

## All Fields

| Field Name             | Field API Name                    | Description                                                                                                                                                                                                                       | Data Type |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Campaign               | `ssot__CampaignId__c`             | A reference ID for a campaign. A campaign is an outbound marketing project that you want to plan, manage, and track. It can be a direct mail program, seminar, print advertisement, email, or other type of marketing initiative. | text      |
| Created Date           | `ssot__CreatedDate__c`            | The date record was created.                                                                                                                                                                                                      | dateTime  |
| Data Source            | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by External Record ID.                                                                                                                  | text      |
| Data Source Object     | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object.                                                             | text      |
| Engagement             | `ssot__EngagementId__c`           | A reference ID for the engagement record, which is described by the Engagement Topic. For example, an Engagement record that describes an email opened event could have a sales campaign as a topic.                              | text      |
| Engagement Topic Group | `ssot__EngagementTopicGroupId__c` | A reference ID for the main list of topics that engagements can be about.                                                                                                                                                         | text      |
| Engagement Topic Id    | `ssot__Id__c`                     | A unique ID used as primary key for the Email Template DMO.                                                                                                                                                                       | text      |
| External Record Id     | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                                                                                | text      |
| External Source Id     | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                                                                                       | text      |
| Internal Organization  | `ssot__InternalOrganizationId__c` | A reference ID for the business unit or other internal organization that owns the business account.                                                                                                                               | text      |
| Last Modified Date     | `ssot__LastModifiedDate__c`       | The date when user last modified record.                                                                                                                                                                                          | dateTime  |
| Opportunity            | `ssot__OpportunityId__c`          | A reference ID for a deal or sale that is in progress, not yet completed.                                                                                                                                                         | text      |
| Promotion              | `ssot__PromotionId__c`            | A reference ID for any type of marketing communication used to inform or persuade target audiences of the relative merits of a product, service, brand, or issue.                                                                 | text      |
