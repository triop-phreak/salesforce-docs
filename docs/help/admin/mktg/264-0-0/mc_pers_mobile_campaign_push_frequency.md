---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2d491c157fedeadf086928df50078bc7c0935766bdd7cde53e40fbb7fe3453
title: Add a Mobile Push Frequency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_push_frequency.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_push_frequency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6994c834f5f18f72d99dda3a5bb923f3e6dc1fe45c7274f935f9de2146694e1
description: To prevent spamming a mobile app user with excessive alerts from a Mobile Push campaign, you can limit the number of notifications a user can receive within a certain time frame.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add a Mobile Push Frequency

To prevent spamming a mobile app user with excessive alerts from a Mobile Push campaign, you can limit the number of notifications a user can receive within a certain time frame.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8554e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8554e54 ">To add a mobile push frequency:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8554e54 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. In the **Channels & Campaigns** section of the main navigation, select **Mobile** | **Mobile Push Settings.**
2. To change the default value from **Daily**, click the dropdown and select one of the following options:
    - All time
    - Hourly
    - Weekly
    - Monthly
    - Custom
3. Enter a number in the **Limit of** field.
4. To add frequency limits, click **+New Frequency Limit**.
5. Click **Save**.