---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90275784842d2556928d574f6de3291133f10b995db40d3986f1e08ee9efa401
title: Set Up Einstein Opportunity Scoring for Sales Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_ai_for_all_setup_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_ai_for_all_setup_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5f4ab8d3eb267ee00fa0ef832a2d3eccd35486825cdd352c36ae5a9071dcdc8
description: Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Turn on Einstein and we take care of the rest.
products:
  - Sales Cloud
release: "264"
---
# Set Up Einstein Opportunity Scoring for Sales Users

Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Turn on Einstein and we take care of the rest.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73960e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73960e69 ">To turn on Einstein Opportunity Scoring For Everyone:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73960e69 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note

- For customers without the Sales Cloud Einstein license, Einstein Opportunity Scoring is available on a rolling basis starting in the Spring ’20 release. For details about timing and eligibility, contact your Salesforce account executive.
- Opportunity scores are available in both Salesforce Classic and Lightning Experience, but you have to turn on Einstein in Lightning Experience.
- When you don’t have any Sales Cloud Einstein licenses, Einstein Opportunity Scoring isn’t available in sandbox or for Salesforce Government Cloud customers.
- If you’re missing the option to enable Einstein Opportunity Scoring, contact Salesforce Customer Support.

1. To get started with Einstein, follow the in-app prompts. Or, from Setup in Lightning Experience, enter Assisted Setup in the Quick Find. Then, select **Assisted Setup** under Einstein Sales.
2. Confirm that you understand what happens when you turn on Einstein.
3. Click **Turn It On**. If needed, review and accept the terms.
    
    Here’s what happens next.
    
    - We analyze your teams’ past opportunities to build a scoring model. Building a model can take anywhere from a few hours to a few days, depending on how much data you have. The model, which is refreshed at regular intervals, is used to generate scores.
    - We add the Score field to your standard and custom opportunity page layouts. If you use full view as your default record view, scores don’t always appear in the layout’s first section.
    - We add the Opportunity Score field to the Recently Viewed list view. Add the field to public opportunity list views and ask your sales teams to add it to their own opportunity list views.
    - We assign the Sales Cloud Einstein For Everyone permission set to all users who have a Salesforce user license. Users see scores after they’re generated. You can remove access for individual users through the permission set.
    - We create a Sales Insights Integration user and assign it to a user profile of the same name. Although you see the user and profile listed in your org, they’re used only behind the scenes. The Sales Insights Integration User is a system-controlled user. You can't edit, deactivate, or delete this user.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)
    
    Tip If you don’t see scores a few days after turning on Einstein, review information about how Einstein scores your opportunities. If you still need help, contact Salesforce Customer Support for assistance.
4. To customize the scoring model, go to the Einstein Opportunity Scoring setup page and click **Review Settings**.
    
    1. Read the introduction, and then click **Next**.
    2. Choose whether to have Einstein consider all opportunity records or only a subset when building the scoring model. Then, click **Next**. If needed, define the conditions, and click **Next**.
    3. Choose whether to have Einstein consider all opportunity custom fields when building the scoring model. Then, click **Next**. If needed, deselect the fields you want Einstein to ignore, and click **Next**.
    4. Review your settings. Then, click **Start** to begin the scoring process.
    
    It can take up to 48 hours to analyze your data, build a new scoring model, and update scores. To check the status, return to the Einstein Opportunity Scoring setup page.

#### See Also

- [Einstein Opportunity Scoring](https://help.salesforce.com/articleView?id=einstein_sales_opportunity_scoring.htm&language=en_US)
- [Manage Sales Users’ Access to Einstein Features](https://help.salesforce.com/s/articleView?id=sales.sales_ai_for_all_setup_manage_users.htm&release=264.0.0&type=5 "Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Access is available through the Sales Cloud Einstein For Everyone permission set. Review who has access to the permission set, what’s included, and how to manage user assignments.")
- [Understand How Einstein Scores Your Opportunities](https://help.salesforce.com/articleView?id=einstein_sales_opportunity_scoring_how_it_works.htm&language=en_US)
- [_Implementation Guide: Einstein Opportunity Scoring for Everyone_](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/sales_ai_for_everyone.pdf)