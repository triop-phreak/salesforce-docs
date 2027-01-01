---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b12c776e5a9c8e70fd3df7c75bc6d0bf49dcfb019c2989db46d783ae9a007052
title: Add a Dynamic Content Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_dynamic_content_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_dynamic_content_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88398dd7cefccbff7f923d516245ad6f7742ac253fac463bd69bf4e944ee04cc
description: Add a dynamic content block to a message to show different content to different recipients based on their attributes or behavior. Use dynamic content to personalize offers, imagery, or messaging without creating separate content assets for each audience segment.
products:
  - Marketing
release: "264"
---
# Add a Dynamic Content Block

Add a dynamic content block to a message to show different content to different recipients based on their attributes or behavior. Use dynamic content to personalize offers, imagery, or messaging without creating separate content assets for each audience segment.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78842e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78842e49 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78842e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78842e49 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78842e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">A CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Before adding dynamic content, add a data graph as a data source. Dynamic content isn't available in an email until a data graph is added. See [Set Up Personalization Features in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&type=5&language=en_US).

1. Open a message in Content Builder and navigate to the content area where you want to add dynamic content.
2. Click **Add Dynamic Content**, or select **Dynamic Content** from the content palette.
3. In the Dynamic Content editor, define the default content block.
    
    The default content block is what recipients see when no rule matches.
4. Click **Add Rule**.
    
    Choose a data source from **Inputs** or **Data**, set the condition (for example, Field equals Value), and add the content to show when the rule matches.
5. Add more rules as needed.
    
    Rules are evaluated in order; the first matching rule applies.
6. Click **Save**.

To reuse this dynamic content block in another message, open that message in Content Builder and add the saved block from the content library.