---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50b09e50008086036f7be1e19fd89effee21b2e49485b9f7e31ab354be12e687
title: Fields on QuoteLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-quotelineitem-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-quotelineitem-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab077ddd9028aba002aacc03970202b822d98355570eb81f3fc59bce50bf5b59
products:
  - Life Sciences
---

# Fields on QuoteLineItem

Life Sciences Cloud fields extend the QuoteLineItem object to represent free goods and total quantity on a quoted order line.

## Fields

### AdditionalFreeItemQty

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of free items that are manually added to the quote line item.

### TotalQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity on the line item, including the manually added free goods.

For more information on the QuoteLineItem object, see [QuoteLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm).

