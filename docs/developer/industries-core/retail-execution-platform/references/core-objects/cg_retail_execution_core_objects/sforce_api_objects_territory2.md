---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 843b9514a85d3378b8424d972893cb5b15df1053e415cd5171799cc60ad6187d
title: Territory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_territory2.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_territory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b5849e08fab7a8fff423a4f08672f55acd05d2d65a7ddab504cbb32a2f1686
products:
  - Consumer Goods
---
# Territory2

Represents a sales territory. Available if Sales Territories has been enabled.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccountAccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Represents the default account record access levels for users that are assigned to the territory. Values are: Read Only Read/Write Owner

Possible values are:

-   `All`
-   `Edit`
-   `Read`

### CaseAccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Represents the default case record access levels for users that are assigned to the territory. Values are: Private Read Only Read/Write

Possible values are:

-   `Edit`
-   `None`
-   `Read`

### ContactAccessLevel

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Represents the default contact record access levels for users that are assigned to the territory. Values are: Private Read Only Read/Write

Possible values are:

-   `Edit`
-   `None`
-   `Read`

### Description

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the territory. The field label in the user interface is Territory Description .

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The field label in the user interface is Territory Name .

### ForecastUserId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** Unique identifier of a territory’s forecast manager. To select a ForecastUserId , select someone in the list of users assigned to the territory.

This is a relationship field.

**Relationship Name:** ForecastUser

**Relationship Type:** Lookup

**Refers To:** User

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the territory. The field label in the user interface is Territory Label .

### OpportunityAccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Represents the default opportunity record access levels for users that are assigned to the territory. Values are: Private Read Only Read/Write

Possible values are:

-   `Edit`
-   `None`
-   `Read`

### ParentTerritory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the territory’s parent territory (if any). If the territory has no parent territory, this value is null .

This is a relationship field.

**Relationship Name:** ParentTerritory2

**Relationship Type:** Lookup

**Refers To:** Territory2

### Territory2ModelId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the territory model that the territory belongs to.

This is a relationship field.

**Relationship Name:** Territory2Model

**Relationship Type:** Lookup

**Refers To:** Territory2Model

### Territory2TypeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the territory type that the territory belongs to.

This is a relationship field.

**Relationship Name:** Territory2Type

**Relationship Type:** Lookup

**Refers To:** Territory2Type
