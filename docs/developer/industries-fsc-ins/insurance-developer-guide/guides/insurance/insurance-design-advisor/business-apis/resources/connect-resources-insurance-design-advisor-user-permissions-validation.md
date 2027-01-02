---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4be2c91e91b19c77666af4ef9a0384ba0cb477d1d135721e6d32706a2be98a1
title: Validate User Permissions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-user-permissions-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-user-permissions-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4402be6a7a53d40468857a9f2337c2b3191162030f8bcbb9f1521e9539a691c
products:
  - Insurance
---

# Validate User Permissions (POST)

Validate whether a user has the necessary org-level and user-level permissions to perform an insurance operation, such as creating a quote or policy. If the user isn’t authorized to perform the specified action, the API returns the validation status along with troubleshooting guidance.

Use this resource at design time to confirm that a user can perform a given insurance operation before guiding them through a setup flow. Provide a `targetOperation` value such as `executeQuote`, `browseCatalog`, or `createPolicy`. Optionally set `userId`. If `userId` isn't specified, the API checks the current running user.

The API resolves org-level and user-level access checks for the operation. When the user is permitted, `isValid` is `true`. When a check fails, `isValid` is `false` and `instructions` names the missing permission set or lists supported operation identifiers. Examples include:

-   Unsupported or blank `targetOperation` — returns invalid with the list of supported values.
-   Missing policy admin access for quote or policy operations — for example, assign `DigitalInsurancePolicyAdminUser`.
-   Missing product admin access for catalog, rating, surcharge, underwriting rule, or clause operations — for example, assign `DigitalInsuranceProductAdmin` or `DigitalInsuranceRunTimeProductAdmin`.

## Resource


```nolang
/connect/insurance/design-advisor/user-permissions-validation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/user-permissions-validation
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Validate User Permissions Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-validate-user-permissions-input.md)

## Response Body for POST

[Insurance Validate User Permissions Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-validate-user-permissions.md)

