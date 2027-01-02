---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a36a43dced1ee711cf9febdb12b72fd2725f9f0f0e36b992053bdae47529950
title: Person Life Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-person-life-event-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-person-life-event-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 678c473dc1984e24cc0da3f1745d35b1653335d7bdb24c094e6544484a9db7e0
products:
  - Data 360
---
# Person Life Event DMO

The Person Life Event DMO represents a major life event for an individual.

## API Name

`ssot__PersonLifeEvent__dlm`

## Category

Profile

## Primary Subject Area

Party

## Primary Key Label

Person Life Event (`ssot_Id_c`).

## Relationships

| DMO Label         | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | --------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Person Life Event | Individual ID   | Many To One (N:1) | Individual        | ID                      | Financial Services Cloud |

## Fields

| Label                       | API Name                           | Description                                           | Data Type | Data Bundle or Origin    |
| --------------------------- | ---------------------------------- | ----------------------------------------------------- | --------- | ------------------------ |
| Event Expiry Date           | `ssot__EventExpiryDate__c`         | The date when the life event expires.                 | Date Time | Financial Services Cloud |
| Person Life Event ID        | `ssot__Id__c`                      | The primary key.                                      | Text      | Financial Services Cloud |
| Individual ID               | `ssot__IndividualId__c`            | The party ID associated to the life event.            | Text      | Financial Services Cloud |
| Is Event Expired            | `ssot__IsEventExpired__c`          | Indicates if the event is expired.                    | Text      | Financial Services Cloud |
| Person Life Event Date Time | `ssot__PersonLifeEventDateTime__c` | The date of the life event.                           | Date Time | Financial Services Cloud |
| Person Life Event Type      | `ssot__PersonLifeEventType__c`     | The type of the life event.                           | Text      | Financial Services Cloud |
| Is Next Major Life Event    | `ssot__isNextMajorLifeEvent__c`    | Indicates if the record is the next major life event. | Text      | Financial Services Cloud |
