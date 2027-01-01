---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec352d890afc4de454a1262843e1d6994e6766cd781ed1f006733f3cf3d7ef22
title: Enable Journeys for Campaign Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_connect_campaign_to_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_connect_campaign_to_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36016785591968b4af56ddf5590ecf57d7d87bb68e118d0b3eb9070739db7c0b
description: To share single or multistep journeys, connect a Salesforce campaign to a Marketing Cloud Engagement Journey. This connection exposes marketing content to your owners, partners, and sellers for personalization in Distributed Marketing.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Journeys for Campaign Send

To share single or multistep journeys, connect a Salesforce campaign to a Marketing Cloud Engagement Journey. This connection exposes marketing content to your owners, partners, and sellers for personalization in Distributed Marketing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12063e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12063e38 ">To connect campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12063e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to the campaign to connect.
2. Select **Connect Campaign** in the Campaign Messages component.
3. Search for and select a Marketing Cloud Engagement business unit.
4. Search for and select an active Marketing Cloud Engagement journey from the selected business unit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note
    
    - Search results are based on journey name and description.
    - You can connect journeys to campaigns before you add campaign members and before you create child campaigns. You can’t remove journeys from campaigns after they're connected.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To select a journey from a different business unit, remove the selected journey. Then, search for and select a new business unit and the new journey.
5. Save.
    
    The journey is connected. Send Email and Send SMS activities on the connected journey populate the Campaign Messages component.

#### See Also

- [Graded Browser Support](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_graded_browser_support.htm&language=en_US)
- [Installing AppExchange Packages](https://developer.salesforce.com/docs/atlas.en-us.appExchangeInstallGuide.meta/appExchangeInstallGuide/appexchange_install_installation.htm)