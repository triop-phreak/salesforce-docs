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

- [Error Handlers](../../mule-runtime/latest/error-handling)
