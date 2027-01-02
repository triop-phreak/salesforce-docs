---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3696d5ba7cb4995bb789e95747b4574b1788d6ec7c65135bfd8ef88426edc0b2
title: MfgProgramTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgprogramtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 045c8dd9d62eaef69c80bf6630d98ce90c91157fb7f61abc4588ff3b760786c6
products:
  - Manufacturing
---

# MfgProgramTemplate

Represents information about the templates associated with a manufacturing program. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the manufacturing program template.

### ProgramTemplateName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The unique identifier for the manufacturing program template.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the manufacturing program template.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Draft`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[MfgProgramTemplateFeed](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[MfgProgramTemplateHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[MfgProgramTemplateOwnerSharingRule](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-ownersharingrule.md):** Sharing rules are available for the object.

**[MfgProgramTemplateShare](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-share.md):** Sharing is available for the object.

