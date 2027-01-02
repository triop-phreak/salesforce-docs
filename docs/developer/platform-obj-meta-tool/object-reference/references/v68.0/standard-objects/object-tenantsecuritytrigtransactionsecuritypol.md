---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3210176d0197d6ad1bd5178f736d3e550702ff2e3d6975f9e6ceb7c88c10bca
title: TenantSecurityTrigTransactionSecurityPol
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritytrigtransactionsecuritypol.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytrigtransactionsecuritypol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2d47f3c455ceb33dd28a5dcc54e242ba3de2007641957df9e54f0f8a1b91009
products:
  - Salesforce Platform
---
# TenantSecurityTrigTransactionSecurityPol

Stores metric details related to Transaction Security Policy triggering events.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read only.

## Fields

### ApexClass

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the Apex class used to evaluate the policy.

### ApexIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Apex code used to evaluate the policy.

### ClientIp

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP, such as a login from AppExchange, is shown as “Salesforce.com IP”.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique within your organization.

### FlowIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the flow used to evaluate the policy.

### FlowName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the Flow used to evaluate the policy.

### LoginKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for which data is being collected.

### PolicyIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of this policy. Contains a unique virtual key from child to parent.

### PolicyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the policy being evaluated.

### PolicyOutcome

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The result of the transaction policy.

### PolicyType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The real time action selected for the policy.

### RequestIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same RequestIdentifier.

### SessionKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant of this triggered the Transaction Security Policy event.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the tenant where this triggered Transaction Security Policy happened.

### Timestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The access time of Salesforce services in GMT. Milliseconds are the most granular setting.

### TriggeredTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time at which the Transaction Security event was generated in ISO8601-compatible format. For example: 2015-07-27T11:32:59.555Z.

### Uri

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URI of the page that’s receiving the request.

### UserIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The username of the user who’s using Salesforce services through the UI or the API.

