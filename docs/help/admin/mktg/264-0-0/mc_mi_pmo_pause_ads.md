---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 795cefb9eac4479589fc67684d4d3a1a112e4d1f12b2a9fe43c7bdd5e6cb2777
title: Pause Low-Performing Ads with Paid Media Optimization Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_pmo_pause_ads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pmo_pause_ads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c617bb13f02ef6aa5e1c1fce4df7e39114a0e61032319d8d051d4fa41d7663a1
description: Use the Paid Media Optimization Agent in Marketing Intelligence to review recommendations and pause selected ads on Google Ads, Meta Ads, and LinkedIn Ads.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Pause Low-Performing Ads with Paid Media Optimization Agent (Beta)

Use the Paid Media Optimization Agent in Marketing Intelligence to review recommendations and pause selected ads on Google Ads, Meta Ads, and LinkedIn Ads.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Paid Media Optimization Agent is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and the Non-GA Credit Consumption, Non-GA Gen AI, and the Non-GA Open AI LLM Provider terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5211e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5211e84 ">To pause low-performing ads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5211e84 ">MI Marketing Manager permission set group and Edit Campaigns permission in the
              relevant channels</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

Make sure that the [Paid Media Optimization Agent (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_set_up_paid_media_optimization_agent.htm&release=264.0.0&type=5 "Use the Paid Media Optimization Agent to review low-performing ads, see pause recommendations, and pause ads directly from Marketing Intelligence in supported channels. The agent helps you optimize campaigns and manage budgets without switching between reports or dashboards.") is set up.

**Pause the Ads**

1. In Marketing Intelligence, from the **Home** tab, select **Boost Performance**.
    
    The **Optimization Suggestions** panel opens on the right.
2. In the Optimization Suggestions panel, under **Pause Low-Performing Ads**, select **View Details**.
3. In the **Agentforce** window, select a campaign objective from the list.
4. Review the recommendation and thresholds, and then select **View Details**. The **Low-Performing Ads** window opens.
5. From the Low-Performing Ads window, review the selected ads. Deselect any ads that you don't want to pause.
6. Select **Pause**.
7. In the **Pause Ads** confirmation dialog, select **Pause**.

The Paid Media Optimization Agent pauses the selected ads. You can view the results in the Activity Log on the **Planning Center** tab. To resume paused ads, go to the channel's Ads Manager.