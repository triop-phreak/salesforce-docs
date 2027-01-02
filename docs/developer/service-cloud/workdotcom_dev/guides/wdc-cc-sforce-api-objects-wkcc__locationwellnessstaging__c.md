---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e49365f260f6c4188fa208427c2de6d2936273871f37dde3d885f186ba2d0fc
title: wkcc__LocationWellnessStaging__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkcc__locationwellnessstaging__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkcc__locationwellnessstaging__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 097c41f1541edcf76ca03b61f2c364f855e09d0d9fa96758bbceef0d3c5b2159
products:
  - Work.com
---

# wkcc\_\_LocationWellnessStaging\_\_c

Deprecated. This object is a staging table for recalculating location wellness facts. Records are removed once the locations have been recalculated. This object is available in orgs that have version 4 or earlier of Work.com installed. This object was deprecated in version 4.2 of Workplace Command Center. In version 4.2 and later, the data in this object is no longer updated.

Records in this object should not be used for custom solutions.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                   | Type      | Properties                                                                    | Description                                                                                                                                                              |
| ----------------------- | --------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LastReferencedDate      | dateTime  | Filter, Nillable, Sort                                                        | The timestamp for when the current user last viewed a record related to this record.                                                                                     |
| LastViewedDate          | dateTime  | Filter, Nillable, Sort                                                        | The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed. |
| Name                    | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort                       | The record name.                                                                                                                                                         |
| OwnerId                 | reference | Create, Defaulted on create, Filter, Group, Sort, Update                      | The ID of the user who currently owns this record. Default value is the user logged in to the API to perform the create.                                                 |
| wkcc\_\_ExternalId\_\_c | string    | Create, Filter, Group, idLookup, Sort, Update                                 | A unique identifier for the record in the format of `<Location Id> + ‘:’ + <Wellness Status>`. This field is unique within your organization.                            |
| wkcc\_\_JobStatus\_\_c  | picklist  | Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update | Indicates the status of this location for processing.Possible values are:<ul><li>`Not Processed`</li><li>`Processing`</li></ul>                                          |
| wkcc\_\_Location\_\_c   | reference | Create, Filter, Group, Sort, Update                                           | The location that needs its fact records recalculated.                                                                                                                   |
