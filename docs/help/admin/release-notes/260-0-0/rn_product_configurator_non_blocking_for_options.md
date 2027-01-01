---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 165efded9fd782e9ef74cefabc0251efda011dfb302d9124cd189c3e180de237
title: Enable Non-Blocking UI Behavior for Attributes and Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_product_configurator_non_blocking_for_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_non_blocking_for_options.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e5f089b4e0f2810e40eecd20bcf91c28ccd44836bb2d90f89f2c31dd836ed33
description: With non-blocking UI behavior for attributes and options, you can change multiple values on a product without waiting for system response, to speed up the configuration process. After the changes load, actions including Save, Save and Exit, Cancel, and Update Prices are available.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enable Non-Blocking UI Behavior for Attributes and Options

With non-blocking UI behavior for attributes and options, you can change multiple values on a product without waiting for system response, to speed up the configuration process. After the changes load, actions including Save, Save and Exit, Cancel, and Update Prices are available.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** To turn on non-blocking behavior for attribute and option values, in your product configuration flow, for the Data Manager component properties, set Non-Blocking Enabled to true. Quantity values are no longer supported for non-blocking UI behavior. Quantity changes are blocked when API calls are in progress.

#### See Also

- [_Salesforce Help_: Enable Non-Blocking Behavior in the Configurator (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.product_configurator_non_blocking_enabled.htm&type=5&language=en_US)