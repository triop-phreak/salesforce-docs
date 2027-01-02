---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3450a0c6be4e465f22971c1bd4d3738d46bf98d82ac802b798c301902270c7c7
title: Removing APIs from the Unified Schema
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/datagraph/remove-api.md
canonical_url: https://docs.mulesoft.com/datagraph/remove-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5fd1d11bda01579a5674f4930f8ca00206eab8733049eb4208500e9b6943706
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
---
product: DataGraph
---

# Removing APIs from the Unified Schema

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can remove APIs from the unified schema as needed. For example, remove an API to add a new
version, or remove an API if the underlying REST API no longer exists.

However, be aware that when you remove an API from the unified schema, you break:

- Any merges and links with the types in the API schema that you remove

- Any existing queries that query the types and fields of the API schema that you remove

To remove an API:

1.  Click **List of APIs added** and select the API that you want to remove.

2.  Click **Remove API**, and then click **Apply Changes**.

## Additional Resources

- [DataGraph Status Overview](https://docs.mulesoft.com/datagraph/status-updates)

- [Edit Your API Schema to Add It to the Unified Schema](https://docs.mulesoft.com/datagraph/edit-schema)
