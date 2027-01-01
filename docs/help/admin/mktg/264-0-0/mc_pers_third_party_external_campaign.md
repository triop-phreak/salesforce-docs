---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7df301c8f4435744906da548c053d7dbaed22b2217c20733b85d9ad5e0d95e6
title: View and Edit External Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_third_party_external_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_third_party_external_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3536b1aaabebf84bc56a8210a7b599402d382d62f36b905eeacca394d45a69cc
description: After you create an external campaign for a third-party product integration, external campaigns appear in the Uncategorized folder as users begin arriving at a landing page. The external campaigns have click-throughs, but not impressions because Personalization doesn’t track impressions for external campaigns. Only the first event of a visit counts toward third-party campaign attribution. Personalization considers each unique visit a session. The first event after 30 minutes of inactivity qualifies as the first event of a visit.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View and Edit External Campaigns

After you create an external campaign for a third-party product integration, external campaigns appear in the Uncategorized folder as users begin arriving at a landing page. The external campaigns have click-throughs, but not impressions because Personalization doesn’t track impressions for external campaigns. Only the first event of a visit counts toward third-party campaign attribution. Personalization considers each unique visit a session. The first event after 30 minutes of inactivity qualifies as the first event of a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81014e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81014e38 ">To view and edit an external campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81014e38 ">A role with Campaigns View/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. From the **Channels & Campaigns** section of the main navigation, select **Third-Party** and then select a third-party campaign from the list of campaigns.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Use the **Search** field to locate the campaign or click folders to find it.
2. To edit the campaign, double-click it, or select it and click **Edit**.
3. Enter a new **Name**, if necessary.
4. To add campaign goals, click **Add a Goal**.
5. Select a **Campaign Goal** from the list of segments.
6. Select a **Measure of Success** for the goal from the dropdown.
7. Add other goals and measures as necessary.
8. Click **Save**.