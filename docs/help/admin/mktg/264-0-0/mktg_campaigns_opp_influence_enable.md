---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b55c547f37590c6971da95ca554c0a37641d50823511216e46022a1dbd6d7c27
title: Attribute Revenue to a Specific Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_opp_influence_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_opp_influence_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e36bcbb8b6a44871ecba743c233680fe099aa4136472efa73d774d38bacab2c7
description: Opportunity Influence for Marketing Cloud Next uses engagement data to tie opportunity revenue back to a specific campaign. An engagement activity is eligible for attribution 30 days before the related opportunity is created to the date that the opportunity is set to Closed/Won. Use this attribution data to help you report on ROI, adjust your strategy for current campaigns, and make decisions about future campaigns.
products:
  - Marketing
release: "264"
---
# Attribute Revenue to a Specific Campaign

Opportunity Influence for Marketing Cloud Next uses engagement data to tie opportunity revenue back to a specific campaign. An engagement activity is eligible for attribution 30 days before the related opportunity is created to the date that the opportunity is set to Closed/Won. Use this attribution data to help you report on ROI, adjust your strategy for current campaigns, and make decisions about future campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83053e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83053e71 ">To enable Opportunity Influence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83053e71 ">
              <span>Modify All Data OR Marketing Cloud Admin permission
                set</span>
            </td>

          </tr>
        </tbody>
      </table>

To attribute revenue, Opportunity Influence identifies people who have engaged with campaign content and have a contact role on a Closed/Won opportunity. Opportunity Influence uses email and SMS click engagement activities to attribute revenue.

Opportunity Influence doesn't use activity data from external sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Opportunity Influence replaces previous campaign attribution features. You must disable previous versions before you enable Opportunity Influence. To avoid confusion, remove the metrics fields for Campaign Influence or Customizable Campaign Influence from your campaign page layout. These fields aren’t used for Opportunity Influence.

Before you enable this feature, keep these considerations in mind.

- If your org uses multiple currencies, revenue amounts aren’t converted but they show the currency symbol defined in each user’s settings.
- Campaign hierarchies aren't reflected in Opportunity Influence revenue data.
- Opportunity Influence attributes revenue based on engagement data related to Individual objects. It doesn’t use unified profile data. For more information, see [Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter and then select **Opportunity Influence**.
2. Review the Readiness Check section and complete any remaining tasks.
3. Click **Enable**, and then turn on the attribution models that you want to use.
    
    First-touch attribution gives credit to the first campaign that an opportunity contact engages with. Last-touch attribution gives credit to the last campaign they engaged with before closing.
    
    When you enable Opportunity Influence, all eligible opportunity records and engagement activity are evaluated to generate attribution data. This process can take up to 1 hour. After that, all opportunity records and related engagement data are assessed hourly. Attribution records are created for opportunities created in the past 30 days based on engagements that have happened in the past 60 days.

After you enable the feature, the Opportunity Influence related list appears on campaign records under Performance. The list shows up to 1,000 opportunity records, in order of revenue.