---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a006fd6d3546966c0b419ca22fd61aa564f6b5cf6f13aa2306feef0c91fb5366
title: wkdw__HealthVerification__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-hr-sforce-api-objects-wkdw__healthverification__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-hr-sforce-api-objects-wkdw__healthverification__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb7660c3a58e0e2f61f2326c462280b3989ab787686241687dbe5f44e918575
products:
  - Work.com
---

# wkdw\_\_HealthVerification\_\_c

Represents a request for verification of a user’s COVID-19 status.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                                       | Type      | Properties                                                         | Description                                                                                                                                                                                                                      |
| ------------------------------------------- | --------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LastReferencedDate                          | dateTime  | Filter, Nillable, Sort                                             | The timestamp for when the current user last viewed a record related to this record.                                                                                                                                             |
| LastViewedDate                              | dateTime  | Filter, Nillable, Sort                                             | The timestamp for when the current user last viewed this record. A null value can mean that the record was only referenced and not viewed.                                                                                       |
| Name                                        | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort            | An auto-generated number representing the health verification.                                                                                                                                                                   |
| OwnerId                                     | reference | Create, Defaulted on create, Filter, Group, Sort, Update           | The ID of the user who currently owns this record. The default value is the user logged in to the API who ran create(). This is a polymorphic relationship field.                                                                |
| wkdw\_\_Case\_\_c                           | reference | Create, Filter, Group, Nillable, Sort, Update                      | The related case record. This is a relationship field.                                                                                                                                                                           |
| wkdw\_\_DeclinationReason\_\_c              | picklist  | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | Reason the employee declines to respond to the health status verification request. One value—`Not specified`—is provided, but you can create more values.                                                                        |
| wkdw\_\_Declined\_\_c                       | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If `true`, indicates that the employee declined to respond to the health status verification request. The default value is `false`.                                                                                              |
| wkdw\_\_Employee\_\_c                       | reference | Create, Filter, Group, Sort, Update                                | The employee whose health status is being verified. This is a relationship field.                                                                                                                                                |
| wkdw\_\_HealthCredentialDocumentDate\_\_c   | date      | Create, Filter, Group, Nillable, Sort, Update                      | The date of the document provided as proof of the employee’s health status.                                                                                                                                                      |
| wkdw\_\_HealthCredentialExpirationDate\_\_c | date      | Create, Filter, Group, Nillable, Sort, Update                      | The expiration date, if any, of the document provided as proof of the employee’s health status.                                                                                                                                  |
| wkdw\_\_Status\_\_c                         | picklist  | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | The status of the health verification. The following values are provided, but you can create your own. <ul><li>`Not Verified`</li><li>`Verified`</li><li>`Declined`</li><li>`Pending Approval`</li></ul>                         |
| wkdw\_\_Type\_\_c                           | picklist  | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | The method of health verification. The following values are provided, but you can create your own.<ul><li>`Documentation of COVID-19 Recovery`</li><li>`Negative COVID-19 Test Results`</li><li>`Proof of Vaccination`</li></ul> |
| wkdw\_\_VerificationDate\_\_c               | dateTime  | Create, Filter, Nillable, Sort, Update                             | The date the employee submitted the verification.                                                                                                                                                                                |
