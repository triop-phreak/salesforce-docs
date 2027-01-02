---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f29870ed835d77c62ee66b000ffdeb030049c05dff3cad5d93e0b5744ba25fbb
title: Record Alert DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-record-alert-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-record-alert-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1ec8b5591f20e0c480cf63d449d8577755b6ca98f41e1dfd9195839b776a661
products:
  - Data 360
---
# Record Alert DMO

The Record Alert DMO represents the alerts for an account.

## API Name

`ssot__RecordAlert__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Record Alert ID (`ssot_Id_c`).

## Relationships

| DMO Label    | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ------------ | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Record Alert | Account ID           | Many To One (N:1) | Account           | ID                      | Financial Services Cloud |
| Record Alert | Reference Context ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                 | API Name                       | Description                                                  | Data Type | Data Bundle or Origin    |
| --------------------- | ------------------------------ | ------------------------------------------------------------ | --------- | ------------------------ |
| Account ID            | `ssot__AccountId__c`           | The associated account for which the alert is generated.     | Text      | Financial Services Cloud |
| Description           | `ssot__Description__c`         | Description of the record alert.                             | Text      | Financial Services Cloud |
| Is Active             | `ssot__isActive__c`            | Indicates if the alert is active.                            | Text      | Financial Services Cloud |
| Message Text          | `ssot__MessageText__c`         | Main content of the alert.                                   | Text      | Financial Services Cloud |
| Name                  | `ssot__Name__c`                | Name of the record alert.                                    | Text      | Financial Services Cloud |
| Record Alert ID       | `ssot__Id__c`                  | The primary key.                                             | Text      | Financial Services Cloud |
| Record Alert Priority | `ssot__RecordAlertPriority__c` | The record alert priority.                                   | Text      | Financial Services Cloud |
| Record Alert Severity | `ssot__RecordAlertSeverity__c` | The record alert severity.                                   | Text      | Financial Services Cloud |
| Reference Context     | `ssot__ReferenceContextId__c`  | The associated context object, for example financial account | Text      | Financial Services Cloud |
