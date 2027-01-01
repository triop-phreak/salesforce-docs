---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0b08c2bf13fa1d19262898d0ae275ef40e2fdb19bdc31f1b79a9396b2fe86ad
title: Add AI Summary to a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_summary_add_to_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52075da11d00389638561bfae240fbe1f4ab48aebf06dad70fcf5b3704878b24
description: Make the AI Summary (formerly Einstein Summary) component available to your users by adding it to the desired record or home page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add AI Summary to a Page

Make the AI Summary (formerly Einstein Summary) component available to your users by adding it to the desired record or home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access AI Summary (formerly Einstein Summary) in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

Create necessary prompt templates in the Prompt Builder. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)

1. Edit a record or home page in Lightning App Builder.
    
    You can only add prompt templates of type User Summary on the home page.
2. Drag the **AI Summary** component onto the page.
    
    You can add the component to the Tab component as well.
3. Customise the header and button labels, select the prompt templates you want to activate.
4. To control when the Continue with Agentforce button is shown, restrict Agentforce integration for specific prompt templates.
5. Save your changes, and then activate the page.

Though you can rearrange the sequence of the selected prompt templates on the Prompt Template window, the AI Summary component doesn't reflect the rearranged sequence.