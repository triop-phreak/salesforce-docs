---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa29c4985444225daad9234e76ba70c7c4a880d7550b68353d5a87006a740e51
title: Field Service Data Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-soap.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6595d4d37ca414fef56f45e951b7b6217bacf2a6c87a2b803a511089d2852baa
products:
  - Field Service
---

# Field Service Data Objects

Field Service is based on a suite of standard and custom Salesforce objects that relate to each other in different ways. These objects also serve as the foundation of the Field Service managed package and mobile app.

The following object relationship diagrams and reference information are your field service object dictionary. Use them to guide your implementation decisions. You can create, retrieve, update, or delete field service records and objects, through our SOAP and REST APIs. You can query these objects using SOQL (Salesforce Object Query Language).

-   **[Field Service Core Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-core.md)**  


    Use Field Service’s core objects to complete essential field service tasks such as managing work orders, defining your service territories, and tracking your workforce.

-   **[Field Service Inventory Management Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-inventory.md)**  


    Use Field Service’s inventory objects to track the storage, request, consumption, return, and retirement of items in your inventory.

-   **[Field Service Preventive Maintenance Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-maintenance.md)**  


    Manage periodic maintenance with the help of maintenance plans, which define the maintenance schedule for specific assets. Maintenance plans typically reflect the terms in a customer’s service contract or entitlements.

-   **[Field Service Product Service Campaign Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-product-service-campaign.md)**  


    Use product service campaign to record the actions to address situations such as product recalls, manual firmware upgrades, safety or compliance audits, or end-of-life communications. Assets affected are associated with a campaign using product service campaign items. Campaign and campaign items can then be associated with work orders and return orders as needed to complete the work.

-   **[Field Service Warranty Management Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-warranty.md)**  


    Use warranty items to record details of the labor, parts, and expenses, along with any exchange options, that are provided to rectify issues with products sold or installed. Create standard warranties for products and product families and, for products you install, record details of additional or extended warranties along with exclusions and void terms.

-   **[Field Service Pricing Data Model](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-pricing.md)**  


    Link work orders to products or assets in your org to track product pricing and work being performed on your customers’ installed products.

-   **[Field Service Object References](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-object-references.md)**  


    Object reference for standard and custom Salesforce objects used in Field Service.


**See Also**  


-   [Salesforce SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)
-   [Salesforce REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm)
-   [Salesforce SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm)

