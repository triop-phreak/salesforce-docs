---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82502a1592386bd35f4444346007673b529ef80efc4d003f6edcedd820994e73
title: DsarPolicyLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dsarpolicylog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dsarpolicylog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cafe5652c6487cfa8a574392036f1b52e476194b537184c1a179d6a245323915
products:
  - Salesforce Platform
---

# DsarPolicyLog

Represents the history of Data Subject Access Request (DSAR) policy execution requests. This log records the status and results of executed DSAR policies for a customer.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is for Privacy Center customers with the ReadAllData or PrivacyDataAccess permissions.

## Fields

### CompletionDatetime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The date and time when the data subject access request was completed.

### DataSubjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The 15–18 character ID of the data subject making the request.
- **Relationship name:** DataSubject
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DeletedDatetime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The date and time when the file generated for the data subject’s request is deleted.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Developer name of the policy.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### DownloadedDatetime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The most recent date and time when the data subject downloaded the file generated at their request.

### DsarError

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 51.0
- **Description:** Represents an error in generating the file for the data subject access request.

### DsarPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the DSAR policy.
- **Relationship name:** DsarPolicy
- **Relationship type:** relationship
- **Refers to:** [DsarPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dsarpolicy.html)

### FileUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The result of the DSAR policy execution. The URL links to a downloadable file that contains the customer data.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the MasterLabel.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label of the policy.

### RequestDatetime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The date and time when a data subject requested access to their data in the org.

### RequestStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the policy execution.
- **Possible values:**
  - **Complete** — Complete
  - **Deleted** — Deleted
  - **Downloaded** — Downloaded
  - **Expired** — Expired
  - **Failed** — Failed
  - **In Progress** — In Progress

### RequestUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The ID of the org employee or admin making the request on behalf of the data subject.
- **Relationship name:** RequestUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as the object.

- **[DsarPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dsarpolicy.md)**: Sharing is available for the object.

