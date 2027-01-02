---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a495c9fe88b54ed4a477d3bd51ad3e8e9ad92317d29d6c8646f80447be4d0d3
title: ListViewChart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-listviewchart.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listviewchart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26a876442729b654708ca615b871f41da9eba8e3986d1f3f596799dbf692960f
products:
  - Salesforce Platform
---
# ListViewChart

Represents a graphical chart that’s displayed on Salesforce for Android, iOS, and mobile web list views. The chart aggregates data that is filtered based on the list view that’s currently displayed.

## Version

Introduced in API version 33.0.

This object is available in API version 33.0 and later and is accessible by portal users.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AggregateField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### AggregateType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ChartType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### GroupingField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the List View Chart.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this List View Chart value. This display value is the internal label that doesn't get translated.

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort

