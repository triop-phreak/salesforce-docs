---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4c8f9d9bb0819d2632dfdbb6f99ba1f8ffeca861bd31d63c798bf81746dce96
title: Failure to store message payload
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/ts-failure2store-msg-payload.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/ts-failure2store-msg-payload
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 27daf3009df7cb1b2602b852a5c39664dbff0db52a6f10a1e8b3d15c2230d730
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# `Failure to store message payload`

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You might occasionally see tracking information such as this in the Activity section of Anypoint
Partner Manager:

```xml
Unrecognized standard from unrecognized partner
Received <datetime>  `Failure to store message payload`
File <name>
```

## Causes

This information appears in the Activity section when one of the following occurs:

- The payload storage API on the host’s profile is not appropriately configured.

- The payload storage API is not functioning.

- The storage solution associated with the payload storage API is not functioning.

## Solution

Take the following actions to verify the Payload Storage API configuration:

1.  Verify the appropriate configuration for the payload storage API by performing a simple test
    request using a browser extension such as Postman on Google Chrome.

2.  Visit Anypoint Runtime Manager to verify that the related payload storage API is active and
    functioning by restarting the app.

3.  If the payload storage app is functioning, verify that the storage solution you are using (such
    as the S3 bucket, Azure Blob store, database, and so on) is up and functioning.

If all these scenarios have been verified successfully, and you still cannot deploy message flows,
please raise a case on the MuleSoft Support Portal.

If you have an existing commercial relationship with MuleSoft and are experiencing problems
accessing your Anypoint Platform account, you can open a case at
[Salesforce Help](https://help.salesforce.com/s/support). If you can’t access the Support Portal,
contact your Customer Success Manager or MuleSoft Account Management team for assistance.
