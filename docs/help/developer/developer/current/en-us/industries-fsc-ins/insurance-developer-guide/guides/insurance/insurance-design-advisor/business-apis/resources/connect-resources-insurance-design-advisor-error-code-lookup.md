---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89415b706e0c8fc03e34bd54ee853aff19689f3cdac7c3b39ec5b6be6c48f7ba
title: Lookup Error Code (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-error-code-lookup.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-error-code-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d070fed9c9749efb339f2b07a6d2f25b68ae48d610ee4585f79ca0cc124fd7ba
products:
  - Insurance
---

# Lookup Error Code (POST)

Look up an insurance error code to retrieve its human-readable description, root cause, and step-by-step resolution instructions. Use this resource when a product model validation error is encountered during setup and you need contextual troubleshooting guidance.

Use this resource at design time to resolve an insurance error code such as `SF-INS-DSAV-00001`. Provide the error code string. The API matches it against registered insurance error codes and returns the description, optional cause, and resolution instructions.

When the error code is known, the response includes the registered description and, when available, localized resolution instructions. When the error code isn’t registered, the API still returns HTTP status 200 with an informative “not found” description and format guidance in `instructions`.

When required input is missing, `errors` can include request-level failures such as:

-   `SF-INS-DSAV-00040` — the error code wasn’t specified. Provide a valid insurance error code. Returned with HTTP status 400 when `errorCode` is null, blank, or the request body is missing.

Insufficient access, or Design Advisor not enabled for the org, returns HTTP status 403. An unexpected failure returns HTTP status 500.

## Resource


```nolang
/connect/insurance/design-advisor/error-code-lookup
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/error-code-lookup
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Lookup Error Code Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-lookup-error-code-input.md)

## Response Body for POST

[Insurance Lookup Error Code Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-lookup-error-code.md)

