---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6f72ed1424296dd01c5b2dba9c227ce33923d41730eebdcf398c096c7deab64
title: Validate Attribute Definitions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-attribute-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-attribute-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7946ec3cc44c8f49baaa3356e9389bbc2af3cad136b50476b16ad82ada32bed2
products:
  - Insurance
---

# Validate Attribute Definitions (POST)

Validate that attribute definitions exist in the org and are active, and return resolution guidance for any attribute that can’t be validated.

Use this resource at design time to confirm that attribute definitions referenced in a product model, constraint model, or request payload exist and are active. For each lookup, specify at least one of `attributeId`, `attributeCode`, or `attributeName`. The API resolves lookups by attribute ID, then attribute code, and then developer name, and returns results in the same order as the request.

A result sets `isValid` to `true` when the attribute definition exists and `IsActive` is true. When the attribute is invalid, `instructions` contains the resolution guidance. Those per-attribute failures are returned in the response body:

-   `SF-INS-DSAV-00030` — the attribute definition wasn’t found.
-   `SF-INS-DSAV-00031` — the attribute definition exists but isn’t active.
-   `SF-INS-DSAV-00032` — the lookup didn’t include an attribute ID, code, or developer name.

Specify `contextDefinitionId` when you need to resolve dynamic context attributes, such as names that start with `DYN__INS__`, against a context definition before the API looks up `AttributeDefinition` records. The API resolves lookups in bulk. Regardless of how many attributes you specify, it issues at most three queries, one for each identifier type, and then matches every lookup against those results.

Top-level errors are returned in `errors` when the request can’t be validated per attribute. A missing request body or an empty lookup list returns `SF-INS-DSAV-00032` with HTTP status 400. Insufficient access, or Digital Insurance not enabled for the org, returns `INSUFFICIENT_ACCESS` with HTTP status 403. An unexpected failure returns `INTERNAL_SERVER_ERROR` with HTTP status 500.

## Resource


```nolang
/connect/insurance/design-advisor/attribute-validation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/attribute-validation
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Attribute Validation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-attribute-validation-input.md)

## Response Body for POST

[Insurance Attribute Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-attribute-validation.md)

