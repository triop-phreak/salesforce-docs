---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8769b4e083b346d966d6f1ea2f4a2f3a5a65e5a5143b0b4381d1134fe7d55550
title: Add a Distributed Marketing Text Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_dm_text_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_dm_text_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fcdab6cf966f5c7e283ff2a266da815a03a9a84151f5d6a74d76600dddbf8ec
description: Follow these steps to add the Distributed Marketing text block to Content Builder.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add a Distributed Marketing Text Block

Follow these steps to add the Distributed Marketing text block to Content Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3463e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3463e38 ">To add the Distributed Marketing Text Block:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3463e38 ">Installed Package | Administer permission.</td>

          </tr>
        </tbody>
      </table>

To prevent marketers from sending emails with empty text blocks, navigate to Compliance & Approvals in Administration and enable the Prevent Empty Text Blocks feature.

1. In Marketing Cloud Engagement, navigate to Setup.
2. Select **Apps** under Platform Tools.
3. Select **Installed Packages**.
4. Select the Distributed Marketing Package, such as Distributed Marketing.
5. Select **Add Component**.
6. Select **Custom Content Block**.
7. Select **Next**.
8. Name the block, such as Distributed Text.
9. Add a description, such as Allow DM business users to enter text.
10. Click this link. A window opens showing the URL you must copy and paste into your browser.
    1. If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/free-text-block/v1/
    2. If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/free-text-block/v1/