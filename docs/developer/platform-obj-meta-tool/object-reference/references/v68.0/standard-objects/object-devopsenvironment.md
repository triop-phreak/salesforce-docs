---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58d516f6f906bfa3be4582397e8d16d3c58602c0b1fdc284f468e5ba258bf86b
title: DevopsEnvironment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopsenvironment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb1e68f5d27444efbc3ebc25648b494063f769b4d785ba7f7286d9c97c169b6
products:
  - Salesforce Platform
---
# DevopsEnvironment

Represents a connection from Lifecycle Center to an environment, which currently can be only a Salesforce org. Developers use development environments to do their work. Each pipeline stage has an associated environment.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanTrackChanges

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether source tracking is enabled for this environment.

The default value is `false`.
- **Default value:** false

### DoceHubType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Possible values are: CORE
- **Possible values:**
  - **CORE** — CORE

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The external reference ID for mapping cross-system records.

This field is unique within your org.

### IsDevEnvironment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the environment is a development environment.

The default value is `false`.
- **Default value:** false

### IsExpired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the connection to the environment is invalid or the environment has expired. For example, a deleted or expired scratch org, or a refreshed sandbox whose org ID no longer matches `OrgIdentifier`.

The default value is `false`.
- **Default value:** false

### IsTestEnvironment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether Lifecycle Center uses `test.salesforce.com` for login. When false, Lifecycle Center uses `login.salesforce.com.`

The default value is `false`.
- **Default value:** false

### IsVibeEnvironment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this pipeline is associated with a Code Builder (Agentforce Vibes) environment.

The default value is `false`.
- **Default value:** false

### LastRevisionCounter

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Tracks the last revision or sync point for source control to determine changes. Lifecycle Center uses this value to ensure that it doesn't pull duplicate records.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the environment.

### NamedCredential

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique name of the named credential that Lifecycle Center uses to authenticate and connect to the org referenced by this environment.

### OrgIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The 18-character ID of the Salesforce org that this environment is connected to. Lifecycle Center connects to an org using a URL. When it connects, it compares its org ID with the value in this field. If the two IDs differ, Lifecycle Center determines that the connected org is a refreshed sandbox.

### OrgType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Classifies the connected Salesforce org.

The default value is `PRODUCTION`.
- **Possible values:**
  - **PRODUCTION** — PRODUCTION (default)
  - **SANDBOX** — SANDBOX
- **Default value:** PRODUCTION

### OrgUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The login URL Lifecycle Center uses to connect to the org.

### RefreshDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that this sandbox was last refreshed from its parent org. Lifecycle Center uses this field with Refresh Source ID to determine post-refresh state. For example, work items that are missing from a recently swapped environment.

### RefreshSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the environment that this sandbox was cloned from. Lifecycle Center uses this field and Refresh Date to determine which work items are missing from a recently swapped environment.

This field is a relationship field.
- **Relationship name:** RefreshSource
- **Relationship type:** relationship
- **Refers to:** [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html)

### ReplacesId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the environment that this one replaces during reconnection or sandbox swap.

This field is a relationship field.
- **Relationship name:** Replaces
- **Relationship type:** relationship
- **Refers to:** [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

## Usage

Use this object to manage and track the Salesforce orgs Lifecycle Center connects to for pipeline stages and work items.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsEnvironmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsEnvironmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsEnvironmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

