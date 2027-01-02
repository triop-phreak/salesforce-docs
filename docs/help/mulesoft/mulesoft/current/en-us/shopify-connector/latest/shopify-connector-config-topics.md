---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: abf1a1eb87144f76f6a5f75313c11437f4711eda0d27a7955e533e08607cf023
title: Shopify Connector - Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/shopify-connector/latest/shopify-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/shopify-connector/latest/shopify-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 28ad9db42594b11998c8f17e5dc9ac02a2992d89e98a75f3a261faddd3729eda
description: MuleSoft Documentation Site
products:
  - Shopify Connector
release: "1.1"
latest: true
---
---
product: Shopify Connector
version: 1.1
is-latest-version: true
---

# Shopify Connector - Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you complete basic Shopify Connector configuration, you can perform additional configuration
tasks.

## Configure Shopify Metafield Values

To configure Shopify metafield values with Shopify Connector, add a custom query parameter to the
operation. Shopify Connector doesn’t support creating new metafields; however, you can modify
existing metafields using the predefined operations that support them.

For example, use the **Product Update** operation to get and update Shopify metafield values:

1.  In the **Advanced** tab of the **Product Update** operation configuration, in the **Query
    Parameters** field, select `Edit inline`.

2.  Add the metafield in the **Key** field and the
    [API details](https://shopify.dev/docs/api/admin-rest/latest/resources/order) in the **Value**
    field.

![Global elements properties window with configuration for getting and updating Shopify metafield values](/mulesoft/current/en-us/shopify-connector/latest/_images/get-update.png)

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
