---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6687b1c3ddcf2b5824c17d95c4dfa6a450d3aae5bc0d42dba60a5e2e95a268
title: Error Handling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/concepts/sforce-api-concepts-errorhandling.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-concepts-errorhandling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff0e9da245db1877778c6f11b9730d22a0c3d731973f065d651ba9b30681b126
products:
  - Salesforce Platform
---

# Error Handling

The API calls return error data that your client application can use to identify and resolve runtime errors.

If an error occurs during the invocation of most API calls, then the API provides these types of error handling.

- For errors resulting from badly formed messages, failed authentication, or similar problems, the API returns a SOAP fault message with an associated [ExceptionCode](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode).
- For most calls, if the error occurs because of a problem specific to the query, the API returns an [Error](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#error). For example, if a [`create()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-create.md) request contains more than 200 objects.

## Error Handling for Session Expiration

When you sign on via the [`login()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-login.md) call, a new client session begins and a corresponding unique session ID is generated. Sessions expire automatically after a predetermined length of inactivity, which can be configured in Salesforce from Setup by clicking **Security Controls**. The default is 120 minutes (two hours). If you make an API call, the inactivity timer is reset to zero.

When your session expires, the exception code INVALID_SESSION_ID is returned. If this code is returned, you must invoke the [`login()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-login.md) call again.

## More About Error Handling

For more information about errors, see these topics.

- [API Fault Element](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#api-fault-element)
- [ExceptionCode ](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)
- [Error](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#error)
