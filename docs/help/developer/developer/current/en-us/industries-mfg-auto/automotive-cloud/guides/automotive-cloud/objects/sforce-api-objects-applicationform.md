---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6917ee3fb281b0d5c398a30e455a0a71052bb3fba2e7e032503e6ac8472c341f
title: Automotive Cloud Fields on ApplicationForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-applicationform.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-applicationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab81c0d64aa768ebbb8dc754538e9fd735130904308a07abe78cc9dbf823d067
products:
  - Automotive
---

# Automotive Cloud Fields on ApplicationForm

Standard fields extend the ApplicationForm object for use in Automotive Cloud to represent high-level information of an application that's submitted for an automotive financial product.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: ApplicationForm](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationform.htm)

## Fields

### `IntakeChannelType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of channel through which the application form is received by the system.

### `TierType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the tier type of an application form, based on which the offer terms are evaluated. Possible values are: `Bronze`, `Gold`, `Platinum`, or `Silver`.

### `TotalDebtToIncomePercent`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cumulative debt to income percentage for all applicants related to the application form.

### `TotalIncomeToExpenseRatio`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cumulative expense to income ratio for all applicants related to the application form.

### `TotalLoanToValuePercent`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cumulative loan to value percentage for all applicants related to the application form.

