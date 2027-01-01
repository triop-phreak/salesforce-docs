---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86b5a7bec46495c3d09768683999e0d68a985a17812a4e0f703170c494159f7d
title: Enable Snippets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_snippets_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_snippets_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bcdfeb0b19fe6112c9514608dfa9cfd9049a0c0c9004148914a401ff2e416b5
description: Before you can use a snippet in an asset, prepare your Salesforce org for the feature and create some snippets. Make sure that the necessary users have access to the Snippets tab and the right related lists.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Snippets

Before you can use a snippet in an asset, prepare your Salesforce org for the feature and create some snippets. Make sure that the necessary users have access to the Snippets tab and the right related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Campaign Snippets are available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with any <span>Account Engagement</span> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business Snippets are available in Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span> <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23524e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23524e103 ">To add related lists and tabs in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23524e103 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Snippet feature uses related lists to appear in your org.

1. Edit the campaign page layout to include the Snippet Assignment related list.
2. Edit the snippet page layout to include the Assignment related list.
3. Identify the users who can create snippets, and make sure that they have access to the Snippets tab.

#### See Also

- [Personalize Content with Handlebars Merge Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_handlebars_merge_language.htm&release=264.0.0&type=5 "Customers are more likely to engage with your messaging when it’s personalized. Use Handlebars merge fields to personalize content you create in Account Engagement with information from your prospect records. You can also insert information about your company, like your business address, and create defaults to use when prospect records don’t contain certain values.")
- [Connect Account Engagement and Salesforce Campaigns](https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_alignment_parent.htm&language=en_US)