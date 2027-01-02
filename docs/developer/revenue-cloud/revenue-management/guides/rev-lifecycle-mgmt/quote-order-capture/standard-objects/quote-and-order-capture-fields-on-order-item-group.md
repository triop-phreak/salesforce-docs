---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1351bd09aa9b865f08571cb873a5f1f1dde5ad7c6cdfb06fa10af3a1094ef98
title: Transaction Management Fields on Order Item Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-order-item-group.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-order-item-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d5282c96afeb6e392b90c8877716153c1995f3cbae31397738e064884dca292
products:
  - Revenue Cloud
---

# Transaction Management Fields on Order Item Group

Standard and custom fields extend the standard Order Item Group object for use in Transaction Management.

## Special Access Rules

These fields require the Revenue Cloud Advanced license. See [Order Item Group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemgroup.htm) for fields on the platform object.

## Fields

### Discount

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The optional discount percentage, specified by the sales representative at the group level. Available in API version 65.0 and later.

### DiscountAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The optional discount amount specified by the sales representative at the group level. Available in API version 65.0 and later.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date of the group. If the `IsRamped` field is set to `true`, Transaction Management sets this date as the end date of all the line items in the group that have the Term-Defined product selling model. Available in API version 65.0 and later.

### IsRamped

**Type:** boolean

**Properties:** Create, Defaulted on Create, Filter, Group, Sort, Update

**Description:** Indicates whether the group is a group ramp segment, which is a period in a group ramp schedule with specific products, quantities, and discounts. You can use this field from Revenue Management only when the **Ramp Deals for Groups in Quotes and Orders** setting is turned on. The default value is `false`. Available in API version 65.0 and later.

### Margin

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The optional margin percentage, specified by the sales representative at the group level. Available in API version 65.0 and later.

### MarginAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The optional margin amount specified by the sales representative at the group level. This amount can also be considered as the summary margin amount calculated by subtracting the total cost from the summary subtotal. Available in API version 65.0 and later.

### ParentOrderItemGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the parent group for a nested quote line group. Available in API version 65.0 and later.

This field is a relationship field.

**Relationship Name:** ParentOrderItemGroup

**Refers To:** OrderItemGroup

### RampUpliftType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The pricing uplift calculation type for ramp segments.

Valid values are:

-   `Compound`
-   `Standard`

This field is available in API version 68.0 and later.

### SegmentType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The duration type of the segment. You can use this field from Revenue Management only when the **Ramp Deals for Groups in Quotes and Orders** setting is turned on.

Valid values are:

-   `Custom`—Available in API version 65.0 and later.
-   `Prorated`—Available in API version 67.0 and later.
-   `Trial`—Available in API version 67.0 and later.
-   `Yearly`—Available in API version 65.0 and later.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date of the group. If the `IsRamped` field is set to `true`, Transaction Management sets this date as the start date of all the line items in the group. Available in API version 65.0 and later.

### SummaryTotalAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The aggregated total amount of nested group lines before any discounts are applied. Available in API version 65.0 and later.

### TotalAdjustment

**Type:** percent

**Properties:** Filter, Nillable, Sort

**Description:** The total discount percentage applied at the group level. This percentage is calculated by using the formula: (Summary Total Amount - Summary Subtotal) / Summary Total Amount. Available in API version 65.0 and later.

### TotalAdjustmentAmount

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The total discount amount at the group level. This amount is calculated by subtracting the summary subtotal from the summary total amount. Available in API version 65.0 and later.

### TotalCost

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The aggregated total cost of nested group lines. Available in API version 65.0 and later.

### TotalMargin

**Type:** percent

**Properties:** Filter, Nillable, Sort

**Description:** The summary margin percentage at the line item level. This percentage is calculated by using the formula: (Summary Subtotal Total Cost) / Summary Subtotal. Available in API version 65.0 and later.

### TotalMarginAmount

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The summary margin amount calculated at the group level. Available in API version 65.0 and later.

