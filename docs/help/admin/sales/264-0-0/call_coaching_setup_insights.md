---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e38bf0f589d3ff53f7698d58d9d8123aa55026766cd638d201d1bf8cac7edd5c
title: Set Up Call Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/call_coaching_setup_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a91d00afc899608c83c032353b07db422b5a9e0d96a64fa6bd91776830523780
description: Configure keyword insights related to mentions of competitors and products that are important to your Salesforce org. Or create custom keyword insights for when words or phrases relevant to your teams are mentioned. If your org has access to Generative Conversation Insights, use generative AI to track important themes and topics.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Call Insights

Configure keyword insights related to mentions of competitors and products that are important to your Salesforce org. Or create custom keyword insights for when words or phrases relevant to your teams are mentioned. If your org has access to Generative Conversation Insights, use generative AI to track important themes and topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102184e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102184e80 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102184e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can create up to 100 custom insights. Each insight can have a maximum of 25 keywords, with each keyword limited to 255 characters.

Automatic insights aren't configurable, and machine learning is used to automatically find these insights.

1. From Setup, enter **Call Insights** in the Quick Find box, and then select **Call Insights**.
2. From the Configurable tab, select **Configure Insight**.
3. Select Keyword Insight or Generative Insight and follow the steps listed.
    
    For more details about configuring generative insights, see [Configure Generative Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.eci_config_gen_insights.htm&language=en_US).
4. For Keyword Insights, enter the competitors and products that are important to your teams.
    
    Be conscious of the keywords and phrases that you select to avoid flagging sensitive information and to ensure the trust, safety, and privacy of your employees and customers. Limit words that could inadvertently or inappropriately affect people based on gender, religion, race, sexual orientation, income level, or any other sensitive category.
    
    Similarly, limit keywords that could be construed as surveilling or monitoring your employees. This feature isn’t a tool to assess employee satisfaction, gauge performance, or define normative behaviors.
5. For custom insights, define insights for words or phrases that are relevant to your teams.
    
    To prevent incorrect classification, avoid keywords already covered by automatic insights. For example, mentions about payment and purchase orders are already covered by the Pricing Mentioned insight, and shouldn’t be used for a new custom insight.
6. Activate and save any relevant keyword insights.
    
    Don't forget to configure separate insights if your insights apply to calls in different languages.