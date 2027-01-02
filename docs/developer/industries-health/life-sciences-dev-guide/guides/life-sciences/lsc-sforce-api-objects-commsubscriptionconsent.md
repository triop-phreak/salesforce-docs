---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b5c2da20011cfc4c6009b9f7f0b84b259feaf6a8fc43c3481560bf9acb28e55
title: CommSubscriptionConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-commsubscriptionconsent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-commsubscriptionconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 378770281d5005a960f27c9d5799cbccb709f6be12928b92673bc4ddf1564d9a
products:
  - Life Sciences
---

# CommSubscriptionConsent

Standard and custom fields extend the standard Communication Subscription Consent object to represent a customer’s consent to a communication subscription. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommSubConsentCmplSnpshtId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the communication subscription consent compliance snapshot record associated with the communication subscription consent.

  This field is a relationship field.

- **Relationship Name**: CommSubConsentCmplSnpsht
- **Refers To**: CommSubConsentCmplSnpsht

### ContactPointId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ID of the contact point, such as an Individual or person account, associated with the communication subscription consent.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContactPoint
- **Refers To**: ContactPointAddress, ContactPointEmail, ContactPointPhone, ContactPointSocial

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.


**See Also**

- [_Object Reference for the Salesforce Platform_: CommSubscriptionConsent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commsubscriptionconsent.htm)
