---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b56331f8a0794c44d2f75bc738d531d1dfc0b90986db45f6396f4d3cdf2ea5ac
title: AuthorizationFormConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authorizationformconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12e8bf129bc382a06b433c540a566373837f78161b0ca4b623851b4852083664
products:
  - Salesforce Platform
---

# AuthorizationFormConsent

Represents the date and way in which a user consented to an authorization form.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### AuthorizationFormTextId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The authorization form text that the Individual consented to.

This is a relationship field.
- **Relationship name:** AuthorizationFormText
- **Relationship type:** relationship
- **Refers to:** [AuthorizationFormText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformtext.html)

### Browser

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### ConsentCapturedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Required. The date and time that consent was given.

### ConsentCapturedSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The source through which consent was captured. For example, user@example.com, www.example.com.

### ConsentCapturedSourceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. The source type through which consent was captured. For example, phone, email, or website.

### ConsentExpirationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0

### ConsentGiverId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Required. The ID of the person consenting to the authorization form.

This is a polymorphic relationship field.
- **Relationship name:** ConsentGiver
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), Applicant, CareProgramEnrollee, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), ResearchStudyCandidate, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DocumentVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The ID of the document version for which consent is given.

This is a relationship field.
- **Relationship name:** DocumentVersion
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### InfoAuthRequestFormId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Relationship name:** InfoAuthRequestForm
- **Relationship type:** relationship
- **Refers to:** InfoAuthRequestForm

### Ip

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### Location

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the authorization form consent.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The ID of a record showing consent of an authorization form.

This is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), ApplicationForm, ApplicationFormRelation, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), ResidentialLoanApplication, Visit

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The status of the authorization form.
- **Possible values:**
  - **Rejected** — Rejected
  - **Seen** — Seen
  - **Signed** — Signed

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AuthorizationFormConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 47.0.

- [AuthorizationFormConsentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AuthorizationFormConsentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AuthorizationFormConsentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

