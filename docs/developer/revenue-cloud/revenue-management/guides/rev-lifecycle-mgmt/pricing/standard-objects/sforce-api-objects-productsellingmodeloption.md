---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f83aa1951feef9f44d2b5a19ed4932017106f2c8d3d662abe83e89d80f781f06
title: ProductSellingModelOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-productsellingmodeloption.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productsellingmodeloption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d29495a20ce386603a1c33aa3f65922953349f0241dcc7b120871801ad9319e7
products:
  - Revenue Cloud
---

# ProductSellingModelOption

A junction object between Product Selling Model and Product2. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the product selling model option.

### DisplayName

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product selling model option to display to customers.

### Increment

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of pricing term units that can be used to increase a subscription term.

### IsDefault

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indcates the default product selling model for a product. Setting a default is optional. A product can only have one default product selling model. The default value is `false`. This field requires Industries EPC.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view but not viewed it.

### Maximum

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of pricing term units for a subscription term.

### Minimum

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum number of pricing term units for a subscription term.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product selling model option.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the Product2 record associated with this ProductSellingModelOption record. This field is a relationship field.
-   **Relationship Name**: Product2
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the ProductSellingModel record associated with this ProductSellingModelOption record. This field is a relationship field.
-   **Relationship Name**: ProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

### ProrationPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the ProrationPolicy record associated with this ProductSellingModelOption record. This field is a relationship field.
-   **Relationship Name**: ProrationPolicy
-   **Relationship Type**: Lookup
-   **Refers To**: ProrationPolicy

