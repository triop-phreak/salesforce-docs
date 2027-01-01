---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096855b0f3708cdd160f805bb49b568d90a520779b7a945bab13fd88c1e02e65
title: Dynamic Capabilities for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_dynamic_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_dynamic_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b741c7326d42b3f10ba681255ed70c93906e6c933283543f4ee82276524f7bc
description: Life Sciences Customer Engagement uses a presentation player that's powered by a Mustache template processor to display dynamic content. Before a page loads, data is collected as a JSON string and fed into the template processor, which uses it to fill in the content placeholders on the presentation page. In the presentation player, users see the fully populated presentation page.
products:
  - Life Sciences
release: "264"
---
# Dynamic Capabilities for Presentations

Life Sciences Customer Engagement uses a presentation player that's powered by a Mustache template processor to display dynamic content. Before a page loads, data is collected as a JSON string and fed into the template processor, which uses it to fill in the content placeholders on the presentation page. In the presentation player, users see the fully populated presentation page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Before each page loads in the presentation player, data for each presentation and the associated visit are collected and provided as a JSON string so that the Mustache template processor can populate placeholders on the presentation page. The JSON data can also be stored as a JavaScript variable, allowing for direct access in presentation ZIP files.

- **[Supported Attributes in Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_supported_attributes.htm&release=264.0.0&type=5)**  
    Using Mustache variables, you can access Life Sciences Customer Engagement attributes dynamically from presentation ZIP files.
- **[JSON Structure for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_json_structure.htm&release=264.0.0&type=5)**  
    Understand the hierarchy and structure of the JSON properties that are available to the Mustache template processor for Intelligent Content presentations.
- **[Presentation Player Functions](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_player_functions.htm&release=264.0.0&type=5)**  
    You can include JavaScript code in the presentation ZIP file for Life Sciences Customer Engagement. These functions enable dynamic, interactive presentation content that can query data, navigate slides, update records, launch emails, start or stop tracking metrics, and embed surveys in presentation pages. When the JavaScript function is called during presentations, the action is performed in the presentation player.
- **[Callback Event Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_callback.htm&release=264.0.0&type=5)**  
    When an event occurs in the Life Sciences Cloud mobile app, you can use a callback event function to notify the page’s JavaScript, HTML, or template. For example, events can be triggered when users pause or resume tracking presentation metrics.