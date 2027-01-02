---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b40a8efe5cc70357fca7ce87f52d7ab711decfe9fa88fda727c16f6fde92fca2
title: Tax Treatment Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-taxtreatmentitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-taxtreatmentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e30a0fb4ea4fa13b21446d1e21bd975d68a179bb16f68dbf21e45ecc9b7d2e71
products:
  - Revenue Cloud
---

# Tax Treatment Item

Represents tax code information that’s used to calculate tax for a product by a specific tax engine. This object is available in API version 66.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Billing Admin permission set or Tax Admin permission set to access this object.

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional details about the tax treatment item.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed a tax treatment item record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a tax treatment item record. If this value is null, it’s possible that the user only accessed the tax treatment item record or a related list view (`LastReferencedDate`), but not viewed the tax treatment item record itself.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name of the tax treatment item.

### ProductCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code of the product that the tax treatment item applies to.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the product that the tax treatment item applies to.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### TaxCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference code that's used when an external tax engine calculates tax.

### TaxTreatmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The parent tax treatment associated with the tax treatment item record.

This field is a relationship field.

-   **Relationship Name**: TaxTreatment
-   **Relationship Type**: Master-detail
-   **Refers To**: TaxTreatment (the master object)

