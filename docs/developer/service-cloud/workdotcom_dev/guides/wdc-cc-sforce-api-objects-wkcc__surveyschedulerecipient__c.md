---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631a0075bbedb1b04738d82b4f19bff4d0141a36b04b5b3d4d107aeb10f52801
title: wkcc__SurveyScheduleRecipient__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkcc__surveyschedulerecipient__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkcc__surveyschedulerecipient__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbbf416863e670329d1792185ca792eaa11b0f5541aa375064cf31b938cfa5ce
products:
  - Work.com
---

# wkcc\_\_SurveyScheduleRecipient\_\_c

Represents details about recipients of surveys sent out by a particular survey schedule. The recipients can be employees or locations. If you change the recipients for a scheduled survey, the updated recipients list is referenced the next time the scheduled survey goes out. This object is available in API version 49.0 and later.

The custom object that represents details of a survey schedule in the org, including the selected survey, email template, and filter criteria, is wkcc\_\_SurveySchedule\_\_c.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                       | Type      | Properties                                              | Description                                                                                                                                                                                       |
| --------------------------- | --------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                        | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort | The automatically generated ID of a survey schedule recipient, using the SSR-{00000000} display format.                                                                                           |
| wkcc\_\_Employee\_\_c       | reference | Create, Filter, Group, Nillable, Sort, Update           | This is a lookup field to the Employee object. Mutually exclusive with the wkcc\_\_Location\_\_c field. If the referenced Employee record is deleted, the wkcc\_\_Employee\_\_c field is cleared. |
| wkcc\_\_Location\_\_c       | reference | Create, Filter, Group, Nillable, Sort, Update           | This is a lookup field to the Location object. Mutually exclusive with the wkcc\_\_Employee\_\_c field. If the referenced Location record is deleted, the wkcc\_\_Location\_\_c field is cleared. |
| wkcc\_\_SurveySchedule\_\_c | reference | Create, Filter, Group, Sort                             | Required. The name of the survey schedule associated with this list of recipients. If the referenced survey schedule is deleted, the associated list of survey recipients is also removed.        |
