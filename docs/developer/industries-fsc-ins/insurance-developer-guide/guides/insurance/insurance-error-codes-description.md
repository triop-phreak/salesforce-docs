---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d717fec7cc2f7c2024d516203cd0d340688b2c324141ebfc85d1dfbddc634d29
title: Error Codes and Responses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-error-codes-description.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-error-codes-description.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae048bea6d5bff518b1654a42351e42631ffb92252d17578c48e2b0a50124eac
products:
  - Insurance
---

# Error Codes and Responses

When using the Insurance APIs, you may encounter error codes and messages under certain conditions. For each family in Insurance, such as Insurance Policy Administration and Quoting, it lists the potential error codes that are related to a specific family and the associated error messages.

Error codes are categorized by ranges to indicate their scope and applicability. Each error code follows the format `SF-xxxx-yyyy`, where:

-   `SF` identifies Salesforce error codes.
-   `xxxx` specifies the Insurance API family or scope.
-   `yyyy` is a unique four-digit identifier for the individual error.

Code ranges and their applicability:

-   `SF-0001-xxxx`—Common error codes applicable to all Insurance APIs across all Insurance families.
-   `SF-0002-xxxx`—Error codes specific to the Insurance Quoting APIs.
-   `SF-0003-xxxx`—Error codes specific to the Insurance Policy Administration APIs.

The following is a list of error code details for the Insurance APIs.

-   **[Common Error Codes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-common-error-codes.md)**  


    Contains the error codes and error code messages that are applicable to all Insurance APIs across all Insurance families.

-   **[Insurance Policy Administration Error Codes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-admin-error-codes.md)**  


    Contains the error codes and error code messages that are applicable to the Insurance Policy Administration APIs.

-   **[Insurance Quoting Errors](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-quoting-error-codes.md)**  


    Contains the error codes and error code messages that are applicable to the Insurance Quoting APIs.


