---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2cb5b724a8927bf748122a4b84c1c4b38eec935ffc6b1bdca71bb4fb7fe31a6
title: TransactionSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-transactionsecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-transactionsecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8149407e6548ba61f1ae4bbc5940573f18e3c30bdb5752ef0e9600508ad81f4
products:
  - Salesforce Platform
---

# TransactionSecurityPolicy

Represents a transaction security policy definition.

## Version

Introduced in API version 35.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The API, or program name, for this policy.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the Transaction Security Policy.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The policy’s name.

  **important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`

This field is available in API version 38.0 and later.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of validation that the policy uses. The default value is `CustomApexPolicy`.
- **Possible values:**
  - **CustomApexPolicy** — CustomApexPolicy — Created with Apex editor.
  - **CustomConditionBuilderPolicy** — CustomConditionBuilderPolicy — Created with Condition Builder

### State

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates whether the policy is active.
- **Possible values:**
  - **Disabled** — Disabled
  - **Enabled** — Enabled

### ActionConfig

- **Type:** textarea
- **Description:** Describes the action to take when the matching Transaction Security policy is triggered. Also indicates the type of notifications selected and the ID of the intended recipient. The recipient must be active and assigned the Modify All Data and View Setup user permissions. Multiple actions can be taken. The actions available depend on the `EventType` field.

### ApexPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the Apex `TxnSecurity.PolicyCondition` or `TxnSecurity.EventCondition` interface for this policy.
- **Relationship name:** ApexPolicy
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### EventType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Used in Legacy Transaction Security only. Indicates the type of event the policy monitors.
- **Possible values:**
  - **AuditTrail** — AuditTrail — Reserved for future use.
  - **Login** — Login — Notifies you when a user logs in.
  - **Entity** — Entity — Notifies you on use of an object type such as an authentication provider or chatter post.
  - **DataExport** — DataExport — Notifies you when any API query is made, such as from the Data Loader API client, or when a Report export occurs.
  - **AccessResource** — AccessResource — Notifies you when the selected resource has been accessed.

  **note:** As of Summer '20, Legacy Transaction Security is a retired feature in all Salesforce orgs.

### ResourceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Used in Legacy Transaction Security only. A resource used to narrow down the conditions under which the policy triggers. For example, with a `DataExport` event, you can select a resource Lead to specifically monitor export activity occurring on your Lead entities. The resources available depend on the `EventType` field.

  **note:** As of Summer '20, Legacy Transaction Security is a retired feature in all Salesforce orgs.

### ExecutionUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Used in Legacy Transaction Security only. The ID of an active user who is assigned the Modify All Data and View Setup user permissions.
- **Relationship name:** ExecutionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

  **note:** As of Summer '20, Legacy Transaction Security is a retired feature in all Salesforce orgs.

### Description

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The description entered for this policy. This field available in API 39.0 and later.

### Metadata

- **Type:** complexvalue
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 39.0
- **Description:** The policy’s metadata. See the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_transactionsecurity.htm) for details.

### FullName

- **Type:** string
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 39.0
- **Description:** The full name of the associated object in the Metadata API. Use to avoid race conditions on create, before you have IDs.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### FlowId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Relationship name:** Flow
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### EventName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 41.0
- **Description:** Used in Real-Time Event Monitoring only. Indicates the name of the event the policy monitors. This field is available in API 31.0 and later.
- **Possible values:**
  - **ReportEvent** — ReportEvent — Tracks when reports are run in your org.
  - **ApiEvent** — ApiEvent — Tracks these user-initiated read-only API calls: `query()`, `queryMore()`, and `count()`. Captures API requests through SOAP API and Bulk API for the Enterprise and Partner WSDLs. Tooling API calls and API calls originating from a Salesforce mobile app aren’t captured.
  - **AdminSetupEvent** — AdminSetupEvent
  - **LoginEvent** — LoginEvent — LoginEvent tracks the login activity of users who log in to Salesforce.
  - **ListViewEvent** — ListViewEvent — Tracks when users access data with list views using Lightning Experience, Salesforce Classic, or the API. It doesn’t track list views of Setup entities.
  - **CredentialStuffingEventStore** — CredentialStuffingEventStore — Tracks when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials.This value is available in API 49.0 and later.
  - **ReportAnomalyEventStore** — ReportAnomalyEventStore — Tracks anomalies in how users run or export reports, including unsaved reports. This value is available in API 49.0 and later.
  - **SessionHijackingEventStore** — SessionHijackingEventStore — Tracks when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier. To detect such an event, Salesforce evaluates how significantly a user’s current browser fingerprint diverges from the previously known fingerprint using a probabilistically inferred significance of change. This value is available in API 49.0 and later.
  - **ApiAnomalyEventStore** — ApiAnomalyEventStore
  - **BulkApiResultEventStore** — BulkApiResultEventStore
  - **PermissionSetEventStore** — PermissionSetEventStore — Tracks changes to permission sets and permission set groups.
  - **FileEventStore** — FileEventStore — Tracks when a user downloads, previews, or uploads a file. FileEventStore is a big object that stores the event data of FileEvent. This object is available in API version 57.0 and later.
  - **GuestUserAnomalyEventStore** — GuestUserAnomalyEventStore
  - **LoginAsEvent** — LoginAsEvent — Tracks the login activity of admins who log in to Salesforce as other users. This object is available in API version 46.0 and later.
  - **LoginAnomalyEventStore** — LoginAnomalyEventStore — Stores the records of data access anomalies that are caused by potentially malicious login actions.
  - **UniversalAnomalyEventStore** — UniversalAnomalyEventStore

### BlockMessage

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The custom message a user receives when their action is blocked by a policy. Used in Real-Time Event Monitoring only. Maximum of 1000 characters. This field appears as null when the default message option is selected and is available only when `EventName` is set to `ApiEvent`, `ListViewEvent`, and `ReportEvent`.

### CustomEmailContent

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The administrator-created custom email content sent when a policy is triggered. Used in Real-Time Event Monitoring only. Maximum of 1333 characters. This field is null when the Custom Email Content setting is selected in the UI but no message content is entered.

Custom messages aren’t translatable.

