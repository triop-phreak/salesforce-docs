---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 822c4f0be9412459152da83f7543e7dca0ae5f8e767e99ff8de4602540630d26
title: PartnershipAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-partnershipagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-partnershipagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e2d259d3fd8a40aead2ee4f27f7f1cabb500ef4e0b3ad3c926a7b2bda71e07
products:
  - Education
---

# PartnershipAgreement

Represents a formal, renewable agreement that defines and governs an institution’s relationship with an external organization, including the scope, duration, and expected outcomes of corporate, research, and workforce partnerships. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### PartnerReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference number of the partner insitution that returned the learner during a learning.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnershipAgreementChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PartnershipAgreementShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

