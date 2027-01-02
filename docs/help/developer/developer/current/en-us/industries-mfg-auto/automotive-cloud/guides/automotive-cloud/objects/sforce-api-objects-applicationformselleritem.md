---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cf55ac38664debe426cb00753e6870f1b87b6cad2441ea91366ae30de46fb16
title: Automotive Cloud Fields on ApplicationFormSellerItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-applicationformselleritem.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-applicationformselleritem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cef33e8b7aa7ce78f2ab2a6e0e58b883497130db5fc64fc83318c9baa0aebfe
products:
  - Automotive
---

# Automotive Cloud Fields on ApplicationFormSellerItem

Standard fields extend the ApplicationFormSellerItem object for use in Automotive Cloud to represent a junction between an application form and an automotive seller product.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: ApplicationFormSellerItem](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationformselleritem.htm)

## Fields

### `AddlProductTermInMonths`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration of the term in months for a seller item that's marked as an additional product related to an application form.

### `IntendedUse`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the intention or purpose of use for a seller item related to an application form.

### `IsAdditionalProduct`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a seller item related to an application product is an additional product (true), or not (false). The default value is `false`.

### `ItemCondition`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the condition of a seller item related to an application form.

