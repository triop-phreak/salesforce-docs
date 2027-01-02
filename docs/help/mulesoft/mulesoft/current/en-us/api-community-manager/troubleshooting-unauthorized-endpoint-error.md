---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 51ee4e53aa5181db8400ff42632f192df9b6f2eaf90fd4b5eec9d7349a88a823
title: Unauthorized Endpoint Error
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-unauthorized-endpoint-error.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-unauthorized-endpoint-error
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55f09fdc7eaf21a4caaf47b1b6c913b27d3394f32aaf00e384f72a5abc507b24
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Unauthorized Endpoint Error

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If calling a real endpoint from the console shows an **Unauthorized Endpoint** error:

1.  Open Salesforce setup.

2.  Open your community’s content security policy (CSP) trusted sites list.

3.  Ensure that the list includes the endpoint site domain.

The console works in the user’s browser and can call only trusted endpoint sites.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
