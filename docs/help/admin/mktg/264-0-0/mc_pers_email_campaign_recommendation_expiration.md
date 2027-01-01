---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76d800fed745aa3c4cd4144e46672fb7cbfd7ffd03db4d27d31d08065ac07360
title: Change the Expiration Time for Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_email_campaign_recommendation_expiration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_recommendation_expiration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39581d0fea643c6732b8175d5e54009f93f46499c87062b3e5a53e2aed0344f5
description: Recalculate recommendations that Personalization shows to users after a set time has elapsed.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Change the Expiration Time for Recommendations

Recalculate recommendations that Personalization shows to users after a set time has elapsed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79765e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79765e38 ">To change expiration time:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79765e38 ">A role with Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

If a user opens an email containing recommendations and then revisits that email within an hour with no other interactions, Personalization shows the same items. If the user revisits the email after an hour, Personalization recalculates the recommendations based on the recipe parameters and shows a different set of items.

1. In the **Channels & Campaigns** section of the main navigation, select **Email > Open Time Campaigns**.
2. Select the desired campaign and click **Edit**.
3. Select **Setup > Campaign Settings**.
4. Select **Specify Custom Expiration Time for Open-Time Recommendations**, and enter the desired parameters.
5. Click **Save**.