---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da6883895b8676133682faa16e8b2aa43d0dafee87f04a843f5d8418b17d3bae
title: Fields on ActionPlanTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-actionplantemplateitem-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-actionplantemplateitem-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6c68aadce68f595fc6dd5c50a98ed1b09843b903882406b291bec0c5783ce3d
products:
  - Life Sciences
---

# Fields on ActionPlanTemplateItem

Life Sciences Cloud fields extend the standard ActionPlanTemplateItem object to support integration with external systems, commonly used for Key Account Management.

## Fields

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.

