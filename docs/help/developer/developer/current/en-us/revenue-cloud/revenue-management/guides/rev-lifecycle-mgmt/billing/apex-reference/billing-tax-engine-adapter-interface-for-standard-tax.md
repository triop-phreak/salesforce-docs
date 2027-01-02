---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae82646840aefb88642636b8d326c86d3e7302a11000958ed076635cc5b660ab
title: TaxEngineAdapter Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/billing-tax-engine-adapter-interface-for-standard-tax.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-tax-engine-adapter-interface-for-standard-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ea2eefc0c42d2ee7f094e86dca7d287e94034670cc668132e5a44f00fc447d8
products:
  - Revenue Cloud
---

# TaxEngineAdapter Interface

Retrieves and evaluates the details from a tax engine to define tax details.

You can extend the TaxEngineAdapter interface to define a custom tax adapter based on your requirements. Use the custom tax adapter with Billing services to implement standard tax.

Create a custom object and associated fields to store tax details, such as tax rate for a country. For example, create a custom object named CountryTaxRate with Country_Code and Tax_Rate fields. Create records to define the details for these fields.

## Methods

-   [`processRequest(requestType)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_commercetax_TaxEngineAdapter.htm) — The `processRequest` method takes an instance of `TaxEngineContext` class and returns a response with the calculated tax details through the `TaxDetailsResponse` class or an error response through the `ErrorResponse` class.

-   **[TaxEngineAdapter Example Implementation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-apex-interface-taxengineadapter-example.md)**  


    Refer to the example implementation of the `TaxEngineAdapter` interface to accept information from a tax engine and evaluate the information to define tax details.

-   **[Tax Mappings for Invoices and Credits](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-tax-contract-mappings-for-invoices-and-credits.md)**  


    You can extend and customize the existing tax interface by using custom metadata types and tax mappings. These customizations help you with unique business requirements such as the inclusion of specific data for accurate calculations and audits.


**See Also**  


-   [*Salesforce Help*: Tax Calculation for Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration.htm)
-   [*Billing Business APIs*: Tax Calculation (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_calculate_taxes.htm)
-   [*Billing Standard Objects*: TaxEngineProvider, TaxEngine, TaxPolicy, and TaxTreatment](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_std_objects_parent.htm)
-   [Tax Engine Reference Gateway Adapter](https://github.com/salesforce-misc/salesforce-tax-engine-reference-gateway-adapters)

