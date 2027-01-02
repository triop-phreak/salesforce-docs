---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13db9262a3bbadd0ba22e78bda10e7d26b54549552daa54bf154808647fdb111
title: ContactPointConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-contactpointconsent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-contactpointconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09ae8c651e241305e6e42fd85cae16acbda2a6527192a0b3cde9b96abdc6d82e
products:
  - Life Sciences
---

# ContactPointConsent

Standard and custom fields extend the standard Contact Point Consent object to represent information about a customer's consent to be contacted via a specific contact point. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactPointId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the contact point record through which the customer consents to be contacted.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContactPoint
- **Refers To**: ContactPointAddress, ContactPointEmail, ContactPointPhone, ContactPointSocial


**See Also**

- [_Object Reference for the Salesforce Platform_: ContactPointConsent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointconsent.htm)
