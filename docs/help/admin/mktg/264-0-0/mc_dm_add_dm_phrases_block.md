---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ca4febf8db842ebdf720480f866d22bdc2526ac9f238b09a5a55fca4748c2ba
title: Add a Distributed Marketing Phrases Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_dm_phrases_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_dm_phrases_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 501bc4dd9bba1f4416e92bc5b2db61c34c67ee1848a481a259026156ca6c9b33
description: Add a phrase block to Content Builder so that users can enter custom phrases.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add a Distributed Marketing Phrases Block

Add a phrase block to Content Builder so that users can enter custom phrases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28450e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28450e38 ">To add the Distributed Marketing Phrases Block</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28450e38 ">Installed Package | Administer permission</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement, go to Setup.
2. Under Platform Tools, select **Apps**.
3. Select **Installed Package**.
4. Select the Distributed Marketing Package.
5. Select **Add Component**.
6. Select **Phrases Block**, and click **Next**.
7. Name the block, such as Distributed Phrase.
8. Add a description, such as Allow DM business users to enter phrases.
9. Click the link, and copy the appropriate URL into your browser.
    - If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/phrases-block/v1/
    - If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/phrases-block/v1/