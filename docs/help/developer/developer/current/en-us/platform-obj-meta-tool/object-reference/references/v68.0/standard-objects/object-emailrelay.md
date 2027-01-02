---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92084eda86fad063622e857ecb7aa02bd797e639987baf3a99d15ea11561e2f5
title: EmailRelay
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emailrelay.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailrelay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42d16633f08014df6e6164754d78b7ae3430a292a8262fb221149ba908f67892
products:
  - Salesforce Platform
---
# EmailRelay

Represents the configuration for sending an email relay. An email relay routes email sent from Salesforce through your company’s email servers.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- You must have the Email Administration, Customize Application, and View Setup user permissions to use this object.

## Fields

### AuthType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Specifies which SASL mechanism Salesforce uses for SMTP authentication. This field is available when Enable SMTP Auth is selected. Select an option:

- PLAIN- Salesforce uses PLAIN SASL mechanism for SMTP authentication. Default.
- LOGIN- Salesforce uses LOGIN SASL mechanism for SMTP authentication

This field is available in API version 52.0 and later.

### E360LifecycleState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### Host

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Indicates the host name or IP address of your company's SMTP server.

### IsHostMxLookupAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0

### IsRequireAuth

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates whether (true) or not (false) authentication is required. When setting this field to true, the `TlsSetting` must be set to `**RequiredVerify**`.

### LastQueriedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 68.0

### Password

- **Type:** encryptedstring
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 44.0
- **Description:** Specifies the password for relay host STMP authentication. When `IsRequireAuth` is set to true, this field is required.

### PlatformType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### Port

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the port number of your company's SMTP server.

- 25
- 587
- 10025
- 11025

### Reason

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0

### RelayHealth

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### SpfUpdateElement

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### TlsSetting

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies whether Salesforce uses TLS for SMTP sessions.
- **Possible values:**
  - **Off** — Off
  - **Preferred** — Preferred
  - **Required** — Required
  - **PreferredVerify** — PreferredVerify
  - **RequiredVerify** — RequiredVerify

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Specifies the username for relay host STMP authentication. When `IsRequireAuth` is set to true, this field is required.

## Usage

An email relay must be associated with an active email domain filter to take effect. If you set up multiple email relays in one org, they are processed in the priority order of their email domain filters.

**tip:** If you also plan to activate Bounce Management and Email Compliance Management, confirm with your email admin that your company allows relaying email sent from Salesforce. For more information on bounce management, see [Configure Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/articleView?id=emailadmin_send_through_salesforce_configure_deliverability.htm).

