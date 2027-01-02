---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 237506e8fae4d81bb46a426eb47c6c6479d86e37e86cf73780bf09df9b66e3b6
title: wkfsl__ShiftAcceptNotification__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkfsl-sforce-api-objects-wkfsl__shiftacceptnotification__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-sforce-api-objects-wkfsl__shiftacceptnotification__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f1a0c3b55cb2c7f47cbc649cb06c7209a22010dbc28ff8bb009dc60b2b97ef2
products:
  - Work.com
---

# wkfsl\_\_ShiftAcceptNotification\_\_c

Represents a helper object to ensure that employees don’t receive more than one mobile app notification when they are assigned a service appointment. This object is installed as a part of the Shift Management managed package. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                           | Type      | Properties                                                                   | Description                                                                                                         |
| ------------------------------- | --------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Name                            | string    | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update | The name of this record.                                                                                            |
| OwnerId                         | reference | Create, Defaulted on create, Filter, Group, Sort, Update                     | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran create(). |
| wkfsl\_\_ServiceResourceId\_\_c | string    | Create, Filter, Group, Nillable, Sort, Update                                | The service resource associated with this record.                                                                   |
| wkfsl\_\_UserId\_\_c            | string    | Create, Filter, Group, idLookup, Nillable, Sort, Update                      | The user associated with this record. This field is unique within your organization.                                |
