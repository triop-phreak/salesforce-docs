---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e29cea8a2457df5a42e3638ecccf938d744ffde53f2ac6ee79aa537e1a7ac4a
title: UsageManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/tooling-objects/tooling-api-objects-usagemanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-usagemanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1e1a2d9aa369c4eb3b2bfb102b5d7819312223d763c081282b0a84ca3e2ef93
products:
  - Revenue Cloud
---

# UsageManagementSettings

Stores organization-level settings that determine how cascading usage grant periods align to subscription or billing dates and how the first grant term is prorated. This object is available in API version 69.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### GrantAlignment

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies how grant periods are aligned. Anniversary aligns grant periods to the subscription start day. Bill Day of Month aligns grant periods to the account bill day of month.

Possible values are:

-   `ANNIVERSARY`—Anniversary
-   `BDOM`—Bill Day of Month

### GrantProration

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Indicates how the grant quantity is calculated for a partial grant period: prorated (PRORATE) or the full quantity (FULL). Required for both alignments. The admin must select a value. There is no entity-level default.

Possible values are:

-   `FULL`—Full
-   `PRORATE`—Prorate

### Language

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The languages in which the usage management setting is supported.

Possible values are:

-   `da`—Danish
-   `de`—German
-   `en_US`—English
-   `es`—Spanish
-   `es_MX`—Spanish (Mexico)
-   `fi`—Finnish
-   `fr`—French
-   `it`—Italian
-   `ja`—Japanese
-   `ko`—Korean
-   `nl_NL`—Dutch
-   `no`—Norwegian
-   `pt_BR`—Portuguese (Brazil)
-   `ru`—Russian
-   `sv`—Swedish
-   `th`—Thai
-   `zh_CN`—Chinese (Simplified)
-   `zh_TW`—Chinese (Traditional)

### ManageableState

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Indicates the manageable state of the specified component that is contained in a package:

-   `beta`—Managed-Beta
-   `deleted`—Managed-Proposed-Deleted
-   `deprecated`—Managed-Proposed-Deprecated
-   `deprecatedEditable`—SecondGen-Installed-Deprecated
-   `installed`—Managed-Installed
-   `installedEditable`—SecondGen-Installed-Editable
-   `released`—Managed-Released
-   `unmanaged`—Unmanaged

### MasterLabel

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Label assigned to the UsageManagementSettings object.

### NamespacePrefix

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values:

-   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
-   In organizations that are Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.
