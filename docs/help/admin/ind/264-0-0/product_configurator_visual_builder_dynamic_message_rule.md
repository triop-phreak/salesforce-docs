---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9b380a1c55aee8f1184947a823f9256a7f1721eb7d7ee03fc465c29e971d7d0
title: Dynamic Message Rule in the Visual Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_visual_builder_dynamic_message_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_visual_builder_dynamic_message_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4758ef4ce83195beae3e184fcd2949df050c23bb5219348e9efc2c51f8cc9ad0
description: The dynamic message rule shows a message to users if the specified condition is true. Include a message to provide the user with information about an item, such as a promotional offer on a selected product.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Message Rule in the Visual Builder

The dynamic message rule shows a message to users if the specified condition is true. Include a message to provide the user with information about an item, such as a promotional offer on a selected product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

In the dynamic message rule window, add one or more expressions to define a condition or conditions that, if true, show a message to the user. Then, enter the message in the Run-time Message field. You can also apply a message severity type to change the message's appearance and convey the level of urgency to the user.

- The informational message type has a gray banner. An informational message doesn't require the user to take any action.
- The warning type has a yellow banner. A warning message allows the user to continue working on the current task, but blocks them from taking the next step on the configuration page until they take action to address the issue described in the message.
- The error type has a red banner. An error message blocks the user from continuing with the current task on the configuration page until they fix the error described in the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note An error message doesn't block a user working in the Transaction Line Editor (Transaction Line Table, or TLT). In that component, the user can still make changes and save the quote, even when the quote contains conditions that trigger an error message.