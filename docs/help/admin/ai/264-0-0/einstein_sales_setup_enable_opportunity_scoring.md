---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de9725b0aef321c269923219268eb73494adc538d8bc4a5ec531109665a45270
title: Enable Einstein Opportunity Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_enable_opportunity_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_opportunity_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c74242435a8057d63268b2e23ccf6e74b1acbb07b0bbd8ccc3d689693a829d87
description: Give your sales team access to scores that help them focus on the right deals. When you set up Einstein Opportunity Scoring, you choose whether to have Einstein consider all opportunity records and opportunity fields or only a subset. If Einstein Opportunity Scoring is on by default, make sure that scores appear where you want, such as your customized opportunity page layouts and public list views.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Enable Einstein Opportunity Scoring

Give your sales team access to scores that help them focus on the right deals. When you set up Einstein Opportunity Scoring, you choose whether to have Einstein consider all opportunity records and opportunity fields or only a subset. If Einstein Opportunity Scoring is on by default, make sure that scores appear where you want, such as your customized opportunity page layouts and public list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to eligible customers for no extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3305e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3305e58 ">To set up Einstein Opportunity Scoring:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3305e58 ">Customize Application AND Modify All Data</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)

Note If you use Sales Cloud Einstein features without any Sales Cloud Einstein add-on licenses, and it’s your first time setting up Einstein Opportunity Scoring, see [Set Up Einstein Opportunity Scoring for Sales Cloud Users](https://help.salesforce.com/s/articleView?id=sales.sales_ai_for_all_setup_overview.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

1. To open the Einstein Opportunity Scoring setup page in Lightning Experience, from Setup, enter Assisted Setup in the Quick Find box, and then select **Assisted Setup**. Then, click **Set Up** next to Einstein Opportunity Scoring.
    
    In Salesforce Classic, from Setup, enter Einstein Opportunity Scoring in the Quick Find box, and then select **Einstein Opportunity Scoring**.
2. Read the introduction, and then click **Next**.
3. Choose whether to have Einstein consider all opportunity records or only a subset when building the scoring model. Then, click **Next**. If needed, define the conditions, and click **Next**.
    
    When you give Einstein only a subset of opportunities to look at, it can yield more accurate scores. For example, if you use external systems to create opportunities that are closed rather quickly, those opportunities don’t reflect the normal opportunity lifecycle and can skew your scores.
    
    When defining conditions, you can use up to 100 fields. The CurrencyIsoCode field isn’t available. The following field data types aren’t supported.
    
    - Address
    - Date
    - Datetime
    - Double
    - Encrypted String
    - Geolocation
    - Multipicklist
    - Reference (However, the RecordTypeId reference field is supported.)
    - Text Area
    - Text Area
    - Time
4. Choose whether to have Einstein consider all opportunity custom fields when building the scoring model. Then, click **Next**. If needed, deselect the fields you want Einstein to exclude, and click **Next**.
    
    Exclude fields from the model only if you’re sure they aren’t part of the opportunity lifecycle. For example, you can safely exclude automatically generated fields, such as IDs and dates. Mistakenly excluding influential fields makes opportunity scores less accurate. If you’re unsure about whether to exclude a certain field, err on the side of caution and include the field.
5. Review your settings. Then, click **Start** to begin the scoring process.
    
    It can take up to 48 hours to analyze your data, build a scoring model, and add scores to opportunities. To check the status, return to the Einstein Opportunity Scoring setup page. If you don’t have enough opportunity data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough opportunity data, Einstein builds a scoring model with your data and uses the model with the better results.
6. Make sure that the Opportunity Score field is on your opportunity page layouts.
    
    - In Lightning Experience (Grouped view), add the Opportunity Score field to your customized opportunity page layouts. Salesforce automatically adds this field to default compact layouts.
    - In Lightning Experience (Full view), Salesforce automatically adds the Opportunity Score field to the Details section of your default and custom layouts.
    - In Salesforce Classic, add the Opportunity Score field to your customized page layouts for opportunities. Salesforce automatically adds this field to the Details section of default page layouts.
7. By default, the Opportunity Score field is on the Recently Viewed list view for opportunities, but add it to public opportunity list views. To get the most out of Einstein Opportunity Scoring, ask your sales teams to add this field to their own opportunity list views.
8. If you use forecasts, add the Opportunity Score field to the opportunity list on the forecasts page.
9. Add the Opportunity Score field to your opportunity reports where appropriate.

#### See Also

- [Select Who Can Use Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&release=264.0.0&type=5 "The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.")
- [Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring.htm&release=264.0.0&type=5 "Let artificial intelligence help you and your team focus on the right opportunities so you can close more deals. Each opportunity is given a score, from 1 to 99, which is available on opportunity records and list views. If you use forecasts in Salesforce, opportunity scores are also available on the forecasts page. Plus, use scores with reports, Process Builder, and workflows. Einstein Opportunity Scoring is available to users with or without a Sales Cloud Einstein license.")
- [Considerations for Setting Up Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_opportunity_scoring_considerations.htm&release=264.0.0&type=5 "Before setting up Einstein Opportunity Scoring, consider these requirements, limitations, and nuances.")
- [Understand How Einstein Scores Your Opportunities](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring_how_it_works.htm&release=264.0.0&type=5 "Learn about the process Einstein uses to predict which opportunities are most likely to be won.")
- [Create Custom Report Types for Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_opportunity_scoring_custom_report_types.htm&release=264.0.0&type=5 "Run reports that show how Einstein Opportunity Scoring impacts your business or what factors have the biggest affect on your deals. First, set up custom report types so that sales managers and other teammates can create the reports they need.")