---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19b0cbaaeb697460db523e728f5e159b7e3ca2eb112305fd9480f6c04a2c9908
title: Add a Distributed Marketing Multivariate Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/add_a_distributed_marketing_multivariate_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.add_a_distributed_marketing_multivariate_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d218f375db170449587a6a5e6ee44023e6626c0a45cb4b506832a7c2ba42b0cc
description: Follow these steps to add the Distributed Marketing multivariate block to Content Builder.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add a Distributed Marketing Multivariate Block

Follow these steps to add the Distributed Marketing multivariate block to Content Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13650e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13650e39 ">To add the Distributed Marketing Multivariate Block</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13650e39 ">Installed Package | Administer permission</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement, navigate to Setup.
2. Select **Apps** under Platform Tools.
3. Select **Installed Package**.
4. Select the Distributed Marketing Package, such as Distributed Marketing.
5. Select **Add Component**.
6. Select **Custom Content Block**.
7. Select **Next**.
8. Name the block, such as Distributed Content Variations.
9. Add a description, such as Allow DM business users to choose from content variations.
10. Click this link. A window opens showing the URL you must copy and paste into your browser.
    1. If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/message-settings-block/v1/
    2. If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/message-settings-block/v1/