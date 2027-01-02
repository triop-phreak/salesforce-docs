---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1afcaf76681e57129213fed776d92d0fabd51b12f1d4cd0becfcd17ef1c3c4f6
title: FinServ AuthorizationFormConsent Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-authorizationformconsent.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-authorizationformconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97d2e9b153a6006c2e47f01c3e6012a2b6facfe5350f4ff04d39bffbcda0a919
products:
  - Financial Services
---

# FinServ AuthorizationFormConsent Custom Fields

Represents the date and way in which a user consented to an authorization form. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Browser\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Collects data at the time of consent from the browser of the person providing consent.

### ConsentExpirationDateTime\_\_c

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Specifies the length of time for which this particular consent, if accepted, lasts. This is a formula field that adds the Consent Captured Date time and Consent Duration Days on the Auth Form entity.

### Email\_\_c

- **Type**: email
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Collects data at the time of consent from the email address of the person providing consent.

### InfoAuthRequestFormId\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identification of the Information Authorization Request Form related to this record.

  This field is a relationship field.

- **Relationship Name**: InfoAuthRequestForm
- **Relationship Type**: Lookup
- **Refers To**: InfoAuthRequestForm

### IP\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Collects data at the time of consent from the IP address of the person providing consent.

### Location\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Collects data at the time of consent from the geo location of the person providing consent.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AuthorizationFormConsentChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AuthorizationFormConsentHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AuthorizationFormConsentShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
