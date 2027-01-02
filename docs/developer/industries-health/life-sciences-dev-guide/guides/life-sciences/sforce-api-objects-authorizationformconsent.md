---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99d96f004cfcea53e6f27d6da8c479c65c9470b2b7538e56dee995f4cea12f96
title: AuthorizationFormConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-authorizationformconsent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-authorizationformconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 833af34babad6b010280640d1ca345d93295b36281945ca45886aa581bba4d40
products:
  - Life Sciences
---

# AuthorizationFormConsent

Where, when, and how consent has been granted by a party for a specific agreement, form, set of terms and conditions, or privacy policy.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommSubConsentCmplSnpshtId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the communication subscription consent compliance snapshot associated with this authorization form consent.

  This field is a relationship field.

- **Relationship Name**: CommSubConsentCmplSnpsht
- **Refers To**: `CommSubConsentCmplSnpsht`

- Available in API version 69.0 and later.