---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 76e95b7554cd3f266edc7b36265e825a1581f1323c647d641b0fa85c279c37d8
title: APIkit for SOAP Error Handling Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/apikit-4-soap-error-handling-reference.md
canonical_url: https://docs.mulesoft.com/apikit/latest/apikit-4-soap-error-handling-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dc5bb718ce29479fdffc63c0675ddbf0f4dcd78c69c48aaad835399e1c1aec6
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
---
product: APIkit
version: 4.x
is-latest-version: true
---

# APIkit for SOAP Error Handling Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

APIkit for SOAP maps routing failures and SOAP fault conditions to typed errors you handle in Mule.
The table in this reference lists each APIKIT-SOAP error type and what it indicates. The scaffolder
does not generate default error-handling logic; add `on-error` strategies in your flows as needed.

## APIkit for SOAP Error Types

APIkit for SOAP defines two error types:

<table><colgroup><col> <col></colgroup><thead><tr><th>Error Type</th><th>Description</th></tr></thead><tbody><tr><td><p>APIKIT-SOAP:ROUTER</p></td><td><p>Routing exception</p></td></tr><tr><td><p>APIKIT-SOAP:FAULT</p></td><td><p>Fault exception</p></td></tr></tbody></table>

## APIkit for SOAP Error Handling

APIkit for SOAP scaffolder generates no error-handling code.

## See Also

- [Error Handlers](https://docs.mulesoft.com/mule-runtime/latest/error-handling)
