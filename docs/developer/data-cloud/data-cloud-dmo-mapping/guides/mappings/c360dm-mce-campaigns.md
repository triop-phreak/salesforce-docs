---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0672c78eea2a43f90d578ce8bbbb5f09864b9359b8b2d7554e6201174651c041
title: "Marketing Cloud Engagement: Campaigns and Journeys Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mce-campaigns.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mce-campaigns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d0145c8d69137f1410605a3716344f357a9a9d578887bab08d70f4f33edb685
products:
  - Data 360
---
# Marketing Cloud Engagement: Campaigns and Journeys Mappings

After a data stream is deployed, the Marketing Cloud Engagement data bundle automatically maps data from Marketing Cloud Engagement to data model objects (DMO)s in Data 360. The Campaigns and Journeys data includes the following DLOs and associated data streams: SFMC Campaign, SFMC Email Publication, SFMC Email Template, SFMC Journey, SFMC Journey Activity, SFMC Push Template, SFMC SMS Template, and SFMC WhatsApp Message Template.

## DLO to DMO Mapping

These data streams relate to campaign and journey data associated with the Marketing Cloud Engagement connector and how that data connects to DMOs.

## SFMC Campaign Data Stream

| DLO Field       | DLO Field Data Type | DMO      | DMO Field          | Additional Info |
| --------------- | ------------------- | -------- | ------------------ | --------------- |
| Campaign Status | text                | Campaign | Campaign Status    |                 |
| Created Date    | date                | Campaign | Created Date       |                 |
| End Date        | date                | Campaign | End Date           |                 |
| External Key    | text                | Campaign | External Key       |                 |
| ID              | text                | Campaign | Id                 | Primary Key     |
| Modified Date   | date                | Campaign | Last Modified Date |                 |
| Name            | text                | Campaign | Name               |                 |
| Start Date      | date                | Campaign | Start Date         |                 |

## SFMC Email Publication Data Stream

| DLO Field                   | DLO Field Data Type | DMO               | DMO Field                     | Additional Info |
| --------------------------- | ------------------- | ----------------- | ----------------------------- | --------------- |
| Created Date                | date                | Email Publication | Created Date                  |                 |
| Email Status                | text                | Email Publication | Engagement Publication Status |                 |
| From Email                  | text                | Email Publication | From Address                  |                 |
| ID                          | text                | Email Publication | Email Publication Id          | Primary Key     |
| Is Tracked                  | text                | Email Publication | Is Tracked                    |                 |
| Job Type ID                 | text                | Email Publication | Engagement Publication Type   |                 |
| Modified Date               | date                | Email Publication | Last Modified Date            |                 |
| Name                        | text                | Email Publication | From Name                     |                 |
| Send Classification Type ID | text                | Email Publication | Send Classification           |                 |

## SFMC Email Template Data Stream

| DLO Field     | DLO Field Data Type | DMO            | DMO Field             | Additional Info |
| ------------- | ------------------- | -------------- | --------------------- | --------------- |
| Asset Type    | text                | Email Template | Engagement Asset Type |                 |
| Created Date  | date                | Email Template | Created Date          |                 |
| Email Name    | text                | Email Template | Name                  |                 |
| Email Subject | text                | Email Template | Subject               |                 |
| ID            | text                | Email Template | Email Template Id     | Primary Key     |
| Modified Date | date                | Email Template | Last Modified Date    |                 |

## SFMC Journey Data Stream

| DLO Field           | DLO Field Data Type | DMO               | DMO Field           | Additional Info |
| ------------------- | ------------------- | ----------------- | ------------------- | --------------- |
| Contact Entry Mode  | text                | Marketing Journey | ContactEntryMode    |                 |
| Created Date        | date                | Marketing Journey | Created Date        |                 |
| Description         | text                | Marketing Journey | Description         |                 |
| ID                  | text                | Marketing Journey | Id                  | Primary Key     |
| Last Published Date | date                | Marketing Journey | Last Published Date |                 |
| Modified Date       | date                | Marketing Journey | Last Modified Date  |                 |
| Name                | text                | Marketing Journey | Name                |                 |
| Status              | text                | Marketing Journey | Status              |                 |
| VersionID           | text                | Marketing Journey | VersionID           |                 |
| Version Number      | text                | Marketing Journey | Version Number      |                 |

## SFMC Journey Activity Data Stream

| DLO Field     | DLO Field Data Type | DMO                        | DMO Field                  | Additional Info |
| ------------- | ------------------- | -------------------------- | -------------------------- | --------------- |
| Created Date  | date                | Marketing Journey Activity | Created Date               |                 |
| Description   | text                | Marketing Journey Activity | Description                |                 |
| ID            | text                | Marketing Journey Activity | Market Journey Activity Id | Primary Key     |
| Is Active     | text                | Marketing Journey Activity | is Active                  |                 |
| Journey ID    | text                | Marketing Journey Activity | Market Journey Id          |                 |
| Modified Date | date                | Marketing Journey Activity | Last Modified Date         |                 |
| Name          | text                | Marketing Journey Activity | Name                       |                 |
| Type Name     | text                | Marketing Journey Activity | Type Name                  |                 |

## SFMC Journey Activity Run Data Stream

| DLO Field        | DLO Field Data Type | DMO                            | DMO Field                     | Additional Info |
| ---------------- | ------------------- | ------------------------------ | ----------------------------- | --------------- |
| Activity Id      | text                | Marketing Journey Activity Run | Marketing Journey Activity Id |                 |
| Activity Name    | text                | Marketing Journey Activity Run | Name                          |                 |
| Activity Type    | text                | Marketing Journey Activity Run | Type                          |                 |
| Contact Key      | text                | Marketing Journey Activity Run | Individual Id                 |                 |
| Created Date     | datetime            | Marketing Journey Activity Run | Created Date                  |                 |
| Document Id      | text                | Marketing Journey Activity Run | Id                            | Primary Key     |
| Journey Id       | text                | Marketing Journey Activity Run | Marketing Journey Id          |                 |
| Status           | text                | Marketing Journey Activity Run | Status                        |                 |
| Transaction Time | datetime            | Marketing Journey Activity Run | Transaction Date Time         |                 |

## SFMC Push Template Data Stream

| DLO Field     | DLO Field Data Type | DMO                         | DMO Field                      | Additional Info |
| ------------- | ------------------- | --------------------------- | ------------------------------ | --------------- |
| Asset Type    | text                | Device Application Template | Engagement Asset Type          |                 |
| Created Date  | date                | Device Application Template | Created Date                   |                 |
| ID            | text                | Device Application Template | Device Application Template ID | Primary Key     |
| Modified Date | date                | Device Application Template | Last Modified Date             |                 |
| Name          | text                | Device Application Template | Name                           |                 |

## SFMC SMS Template Data Stream

| DLO Field     | DLO Field Data Type | DMO          | DMO Field             | Additional Info |
| ------------- | ------------------- | ------------ | --------------------- | --------------- |
| Asset Type    | text                | SMS Template | Engagement Asset Type |                 |
| Created Date  | date                | SMS Template | Created Date          |                 |
| ID            | text                | SMS Template | SMS Template ID       | Primary Key     |
| Modified Date | date                | SMS Template | Last Modified Date    |                 |
| Name          | text                | SMS Template | Name                  |                 |

## SFMC WhatsApp Message Template Data Stream

| DLO Field     | DLO Field Data Type | DMO              | DMO Field                | Additional Info |
| ------------- | ------------------- | ---------------- | ------------------------ | --------------- |
| AssetTypeID   | text                | Message Template | Engagement Asset Type Id |                 |
| Created Date  | date                | Message Template | Created Date             |                 |
| ID            | text                | Message Template | Message Template Id      | Primary Key     |
| Modified Date | date                | Message Template | Last Modified Date       |                 |
| Name          | text                | Message Template | Name                     |                 |
