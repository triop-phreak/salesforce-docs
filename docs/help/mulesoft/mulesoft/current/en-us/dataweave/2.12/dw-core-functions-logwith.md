---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ae6598f7c300fa867a941771406e9642442cabeca946e925f051aefc5148f54
title: logWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-logwith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-logwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f6a570557ae938817541b798d9ae38190a9b41956e1f1dca4ca56067da4bfe84
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# logWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## logWith<T>(level: LogLevel, prefix: String, value: T): T

Without changing the value of the input, `logWith` returns the input as a system log at the
specified level. This makes it simple to debug your code, because any expression or subexpression
can be wrapped with **log** and the result is printed out without modifying the result of the
expression. The output is printed in application/dw format.

The prefix parameter is optional and allows finding the log output easily.

Use the `LogLevel` to categorize log events by severity and control the verbosity of the logs.

Use this function to help with debugging DataWeave scripts. A Mule app outputs the results through
the `DefaultLoggingService`, which you can see in the Studio console.

_Introduced in DataWeave version 2.10.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>level</code></p></td><td><p>Log level that indicates the severity of the event.</p></td></tr><tr><td><p><code>prefix</code></p></td><td><p>An optional string that typically describes the log.</p></td></tr><tr><td><p><code>value</code></p></td><td><p>The value to log.</p></td></tr></tbody></table>
