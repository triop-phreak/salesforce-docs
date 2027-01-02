---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa30c90891e321d4a92cb3bc27735b3acb42b2d4203a416723876668c19c2a0
title: Automotive Cloud Fields on ApplicationFormProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-applicationformproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-applicationformproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc82c0fe8b05f2e55e25d35d790a9a88441d9e7683846c8a0e71da237250fb4
products:
  - Automotive
---

# Automotive Cloud Fields on ApplicationFormProduct

Standard fields extend the ApplicationFormProduct object for use in Automotive Cloud to represent the relationship between an application form product and a deviation.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: ApplicationFormProduct](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationformproduct.htm)

## Fields

### `DownPayment`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The downpayment amount an applicant wants to pay for the applicant form product.

### `PartnerVisibleStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the application for a product that is submitted by the applicant as visible to a partner, such as a broker or a dealer. Possible values are:

-   `Approved`
-   `Awaiting Signature`
-   `Contract Generation`
-   `Contract in review`
-   `Lender Approved`
-   `Lender Rejected`
-   `Loan Booked`
-   `Need More Info`
-   `Rejected`
-   `Signature Complete`
-   `Submitted for review`

### `RequestedMonthlyPayment`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The monthly payment amount an applicant wants to pay for the applicant form product.

### `TotalBrandOwnedItemAmt`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total value of brand-owned seller items requested for financing.

### `TotalVendorOwnedItemAmt`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total value of vendor-owned seller items requested for financing.

