---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3def78f8fbf521ab46ed36c123474f30f5378b4b74d2eedc5ae9e376a3fcc539
title: Fields on Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-quote-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-quote-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef9732789ff09b4864de35dff5c70ab3b0044c2687efe1d44911ee8745ae9b64
products:
  - Life Sciences
---

# Fields on Quote

Life Sciences Cloud fields extend the Quote object to represent visit, delivery, payment, and pricing information for quoted orders.

## Fields

### AdditionalInformation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information that isn't captured in other fields on the quote.

### AggregationStrategy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The aggregation strategy used for cumulative pricing.

### BillingContactPointAddress

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The corporate or store billing address. This address is a contact point address on the account.

    This field is a relationship field.

-   **Relationship Name**: BillingContactPointAddress
-   **Refers To**: ContactPointAddress

### CaptureDate

-   **Type**: date
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the quoted order is created.

### DistributionChannel

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The distribution channel associated with the quote.

    This field is a relationship field.

-   **Relationship Name**: DistributionChannel
-   **Refers To**: DistributionChannel

### PaymentTerm

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The intended payment term for this quote.

    This field is a relationship field.

-   **Relationship Name**: PaymentTerm
-   **Refers To**: PaymentTerm

### RequestedFirstDeliveryDate

-   **Type**: date
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The earliest delivery date the customer requested for products in the quote.

### ShippingContactPointAddress

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The warehouse or store location where products are shipped. This address is a contact point address on the account.

    This field is a relationship field.

-   **Relationship Name**: ShippingContactPointAddress
-   **Refers To**: ContactPointAddress

### TotalFreeItemQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total number of free goods in the quote.

### TotalQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity of items in the quote.

### Visit

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The visit during which a quoted order is created.
-   **Relationship Name**: Visit
-   **Refers To**: Visit

For more information on the Quote object, see [Quote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm).

