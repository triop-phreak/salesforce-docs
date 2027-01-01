---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08d38d7ee8a2d36c75e2359beb991d857e68cfb2bf9fe66914da1c1e798ddf4c
title: Control and Metadata Change Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_control_events_supported_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_control_events_supported_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb03f48c16efcd8b7e30190d6f0180f71bd88c60e33441e2ec01927e7118b72c
description: Set up notifications for your Data 360 data in Flow Builder and create reports to see your Data 360 statuses.
products:
  - Data 360
release: "264"
---
# Control and Metadata Change Events

Set up notifications for your Data 360 data in Flow Builder and create reports to see your Data 360 statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

Data 360 supports several configuration objects with control events notifications, so you don’t have to view object records in Lightning Experience to receive the latest updates. With these event notifications, you can also get accurate visibility on the use of Data 360 in reports and dashboards. Set up notifications for your Data 360 data in Flow Builder and create reports to see your Data 360 statuses.

You can set up process flows on top of these Data 360 configurations.

## Data Stream

- ImportRunStatus
    - Field Values: PENDING, IN\_PROGRESS, SUCCESS, FAILURE
- LastRefreshDate
    - Field Values: Date
- LastNumberOfRowsAddedCount
    - Field Values: Number
- TotalNumberOfRowsAdded
    - Field Values: Number
- TotalRowsProcessed
    - Field Values: Number

## Segment (MarketSegment)

- SegmentStatus
    - Field Values: INACTIVE, COUNTING, PROCESSING, ACTIVE, ERROR
- Last SegmentStatusDateTime
    - Field Values: Date
- LastSegmentStatusErrorCode
- LastSegmentMemberCount
    - Field Values: Number
- LastSegmentRemainderCount
    - Field Values: Number
- LastSegmentExcludedCount
    - Field Values: Number
- PublishStatus
    - Field Values: PUBLISHING, SUCCESS, ERROR, NOT\_PUBLISHED

## Activation (MarketSegmentActivation)

- LastPublishStatus
    - Field Values: PUBLISHING, SUCCESS, ERROR, PARTNER\_ERROR, SEGMENT\_ERROR
- RecordCount
    - Field Values: Number (Long)
- LastPublishedDate
    - Field Values: DateTime

## Calculated Insights (MktCalculatedInsight)

- LastRunDateTime
    - Field Values: Date
- LastRunStatusDateTime
    - Field Values: Date
- LastRunStatus
    - Field Values: NONE, PENDING, PROCESSING, SUCCESS, ERROR, ABORTED
- LastCalcInsightStatusErrorCode
    - Field Values: PROCESSING\_FAILED, CREATE\_FAILED, DELETE\_FAILED, VALIDATION\_FAILED

## Identity Resolution (IdentityResolution)

- LastRunStatus
    - Field Values: SUCCESS, ERROR, IN\_PROGRESS
- ErrorCode
    - Field Values: NO\_ERROR, PUBLISHING\_ERROR, DELETING\_ERROR, UNKNOWN\_ERROR, NO\_MATCH\_RULES\_ERROR
- LastRunStatusDateTime
    - Field Values: Date
- SourceCount
    - Field Values: Number (Long)
- MatchCount
    - Field Values: Number (Long)
- UnifiedCount
    - Field Values: Number (Long)
- ConsolidationRate
    - Field Values: Number (Double)

## DataObjectMetadataChgEvent (Platform Event)

- EventType
- SchemaVersion
- EventPublishDate
    - Field Values: Date
- EventCreationDate
    - Field Values: Date
- SourceTableDeveloperName
    - Field Values: Text
- Trigger
    - Field Values: Text (Create, Update, Delete)
- PreviousValue
    - Field Values: Text
- CurrentValue
    - Field Values: Text

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

```sql
"EventType": "DataObjectMetadataChgEvent",
      "SchemaVersion": "1.0",
      "EventPublishDate": "2021-08-03T12:09:32.675Z",
      "EventCreationDate": "2021-08-03T12:09:31.571Z",
      "SourceTableDeveloperName": "Ind2__dll",
      "Trigger": "Update",
      "PreviousValue": "{"fields":[{"name":"address__c","displayName":"Address","type":"STRING"},{"name":"birthdate__c","displayName":"birthdate","type":"DATE_TIME"},{"name":"childrencount__c","displayName":"childrencount","type":"NUMBER"},{"name":"DataSource__c","displayName":"Data Source","type":"STRING"},{"name":"DataSourceObject__c","displayName":"Data Source Object","type":"STRING"},{"name":"emailnew__c","displayName":"EmailNew","type":"STRING"},{"name":"firstname__c","displayName":"FirstName","type":"STRING"},{"name":"gender__c","displayName":"gender","type":"STRING"},{"name":"id__c","displayName":"id","type":"STRING"},{"name":"InternalOrganization__c","displayName":"Internal Organization","type":"STRING"},{"name":"lastname__c","displayName":"LastName","type":"STRING"},{"name":"maritalstatus__c","displayName":"maritalstatus","type":"STRING"},{"name":"maritalstatusname__c","displayName":"maritalstatusname","type":"STRING"},{"name":"occupation__c","displayName":"occupation","type":"STRING"},{"name":"partyid__c","displayName":"partyid","type":"NUMBER"},{"name":"personname__c","displayName":"personname","type":"STRING"},{"name":"phone__c","displayName":"Phone","type":"STRING"},{"name":"socialhandle__c","displayName":"SocialHandle","type":"STRING"},{"name":"yearlyincome__c","displayName":"yearlyincome","type":"NUMBER"}],"category":"Profile","name":"Ind2__dll","displayName":"Ind2","primaryKeys":[{"name":"id__c","displayName":"id","indexOrder":"1"}]}"
      "CurrentValue": "{"fields":[{"name":"address__c","displayName":"Address","type":"STRING"},{"name":"birthdate__c","displayName":"birthdate","type":"DATE_TIME"},{"name":"childrencount__c","displayName":"childrencount","type":"NUMBER"},{"name":"DataSource__c","displayName":"Data Source","type":"STRING"},{"name":"DataSourceObject__c","displayName":"Data Source Object","type":"STRING"},{"name":"emailnew__c","displayName":"EmailNew","type":"STRING"},{"name":"firstname__c","displayName":"FirstName","type":"STRING"},{"name":"gender__c","displayName":"gender","type":"STRING"},{"name":"id__c","displayName":"id","type":"STRING"},{"name":"InternalOrganization__c","displayName":"Internal Organization","type":"STRING"},{"name":"lastname__c","displayName":"LastName","type":"STRING"},{"name":"maritalstatus__c","displayName":"maritalstatus","type":"STRING"},{"name":"maritalstatusname__c","displayName":"maritalstatusname","type":"STRING"},{"name":"occupation__c","displayName":"occupation","type":"STRING"},{"name":"partyid__c","displayName":"partyid","type":"NUMBER"},{"name":"personname__c","displayName":"personname","type":"STRING"},{"name":"phone__c","displayName":"Phone","type":"STRING"},{"name":"socialhandle__c","displayName":"SocialHandle","type":"STRING"},{"name":"yearlyincome__c","displayName":"yearlyincome","type":"NUMBER"}],"category":"","name":"Ind2__dll","displayName":"Ind2","primaryKeys":[{"name":"id__c","displayName":"id","indexOrder":"1"}]}",
```

## SearchIndexJobStatusEvent (Platform Event)

- ApiName
    - Field Values: Text
- ErrorCode
    - Field Values: Text
- EventCreationDate
    - Field Values: DateTime
- EventPublishDate
    - Field Values: DateTime
- EventType
    - Field Values: Text
- IndexRefreshedOn
    - Field Values: DateTime
- SchemaVersion
    - Field Values: Text
- RuntimeStatus
    - Field Values: Ready, In Progress, or Failed

Using these object types, create flows in Flow Builder to monitor your data streams for results or changes.