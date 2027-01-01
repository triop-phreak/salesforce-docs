---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 394fcc37d91f5329c41d1152c8c31e079819946019959f46d797b96ebd69195c
title: Enable Einstein Lead Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_enable_lead_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_lead_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76fdd68dc5309f725ab87eb6acad6a329e802dc4364a5937d69f2c1142e01626
description: Give your sales team access to scores that help them prioritize leads. Turn on Einstein Lead Scoring, and then select a lead conversion milestone to use, which leads to score, and which lead fields to consider during scoring.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Enable Einstein Lead Scoring

Give your sales team access to scores that help them prioritize leads. Turn on Einstein Lead Scoring, and then select a lead conversion milestone to use, which leads to score, and which lead fields to consider during scoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3579e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3579e49 ">To enable Einstein Lead Scoring:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3579e49 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p> Modify All Data </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> View All
                Profiles</p>
            </td>
          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

1. Go to Setup. In the Quick Find box, enter Einstein Lead Scoring, and select **Einstein Lead Scoring** under **Einstein Sales**.
2. Turn on Einstein Lead Scoring.
3. Choose whether to use default settings or custom settings.
    
    If you choose default settings, Einstein looks for leads converted to accounts and contacts, scores all of your leads together, and considers all lead fields during scoring. When using default settings, you can skip the remaining steps and click **Score Leads**.
4. If you chose custom settings, on the Conversion Milestone page, choose the lead conversion milestone (accounts and contacts or opportunity creation) that matches your business practices. Does your sales team simply convert leads to accounts and contacts, or do they create opportunities when they convert leads? Then click **Save & Next**.
5. On the Lead Segments page, choose whether you want Einstein to score all of your leads together, or only certain segments of your leads that meet criteria you specify. To score segments of your leads separately, click **Segments of Leads**. Otherwise, click **Save & Next**.
    
    Why would you want to score segments of your leads separately? Let’s say you have domestic leads and international leads. Their conversion patterns could have significant differences. If you use the Country field to put them in different segments, Einstein can calculate more accurate scores based on those patterns. Define your segments based on the criteria that make sense for your business.
6. If you want Einstein to score segments of your leads separately, click **Add Segment**.
    
    - Give the segment a name of up to 80 characters.
    - Choose whether to include records that meet all of your conditions or any of your conditions.
    - To add filter criteria for the segment, click **Add Condition** and then choose a field, operator, type and value.
        
        You can specify up to 100 field filters for the leads you want to score. The CurrencyIsoCode field can’t be used in lead field filters.
        
        The following field data types also can’t be used in lead field filters.
        
        - Address
        - Date
        - Datetime
        - Double
        - Encrypted String
        - Geolocation
        - Multipicklist
        - Reference — However, the RecordTypeId reference field is supported.
        - Text Area
        - Time
    - Add any other conditions you want the segment to meet.
    - Repeat the process for any additional lead segments you want to create. You can create up to 35 segments.
        
        Leads that don’t meet the conditions for any segment are ignored when Einstein builds the predictive model.
    - If you created more than one lead segment, drag them into priority order. If a lead falls into multiple segments, Einstein scores it as part of the highest priority segment.
    - When you’re done adding segments, click **Save & Next**.
7. On the Included Fields page, choose whether you want Einstein to include all your lead fields when building the predictive model for each lead segment. By default, Einstein includes all lead fields. To include only certain fields, click **Include Fields...** and then deselect the fields you don’t want Einstein to include. When you’re done, click **Next**.
    
    Why would you tell Einstein not to include some fields? Some businesses use fields that don’t affect a lead’s chance of converting. For example, you could have a field that indicates the reason a lead didn’t convert. Telling Einstein to exclude those fields yields more accurate lead scores. Before excluding a field, make sure that the field doesn't affect the lead's chance of converting. Excluding fields that do affect score analysis decreases the accuracy of your lead scores. If you’re uncertain about whether to exclude a particular field, include it and then check the Einstein Lead Scoring dashboard to see what effect it has on your scores.
    
    If you tell Einstein to score all leads together in the All Leads (Default) segment, Einstein includes any new fields you add to leads automatically. If you create lead segments, add any new fields to your segments manually in Setup. If you decide to delete an included field from the Lead object, exclude the field from all segments and wait for Einstein to update your scores before deleting it.
    
    The fields that Einstein can include come from the fields that the Sales Insights Integration User can access. If field-level security restricts that user’s access to a field, the field doesn’t appear in the Included Fields list, even if you can see it yourself. To make a field available for scoring, give the Sales Insights Integration User access to it.
8. On the Review Settings page, confirm your choices. If you want, you can edit them.
9. When you’re done, click **Score Leads**.
    
    Einstein analyzes your teams’ past converted leads to build a scoring model for each lead segment. It can take up to 48 hours to analyze your data, build a scoring model for each lead segment, and add scores to leads. To check the status, return to the Einstein Lead Scoring setup page.
    
    When you score all leads together without creating segments, and you don’t have enough lead conversion data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough lead data, Einstein builds a scoring model with your data and uses the model with the better results.
10. Using the Lightning App Builder, make sure that the Einstein Lead Scoring component was added to Lightning pages for leads. In Salesforce Classic, add the Lead Score field to lead page layouts. The Lead Score field can’t be used on the same page layout as the Lead Score Distribution or Conversion Rate by Lead Score report components.
    
    To see the Einstein Lead Scoring component, users must have read access to the Company, Phone, and Email fields on leads.
11. After scores are available, add the Lead Score field to public lead list views. Salesforce automatically adds this field to default list views.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)

Note Order matters when you remove a field. If you delete a Lead field, or hide it from the Sales Insights Integration User, while Einstein still includes it in a model, you get an error and the field no longer appears in the Included Fields list, so you can’t deselect it. To avoid this problem, first deselect the field from all segments, wait for Einstein to update your scores, and then change field-level security or delete the field.

If you want to update your lead scoring setup, your changes become draft settings until you click **Score Leads** again. You can save your draft settings and update them as often as necessary before using them to score leads.

If you choose to change your Einstein Lead Scoring settings, and CRM Analytics Data Sync is also enabled, you can see errors during data sync. These errors occur because the ScoreIntelligenceId field on leads is unavailable for data sync while Einstein rebuilds your lead scoring model. The data sync errors resolve when the model is rebuilt, and updated scores appear on lead records.

If you previously turned off Einstein Lead Scoring and are turning it back on, update settings in the Einstein Lead Scoring app in Analytics Studio.

- In Analytics Studio, click the **Einstein Lead Scoring** app.
- Click **Reconfigure app**. If you don’t see that link, click **New version available**.
- Read the message about overwriting existing customizations, and then select **It’s OK to overwrite current app and any customizations**.
- Click **Continue**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_tip.png)

Tip To get the most out of Einstein Lead Scoring, tell sales reps to add the Lead Score field to their lead list views.

#### See Also

- [Select Who Can Use Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&release=264.0.0&type=5 "The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.")
- [Considerations for Setting Up Einstein Lead Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_els_setup_considerations.htm&release=264.0.0&type=5 "Before you set up Einstein Lead Scoring, consider these requirements and limitations.")
- [Einstein Lead Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_lead_insights.htm&release=264.0.0&type=5 "Use AI to score your leads by how well they fit your company’s successful conversion patterns. Let your sales team prioritize their leads by lead score. See which fields influence each lead score most.")
- [Troubleshoot Sales Cloud Einstein Setup Errors](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_els_errors.htm&release=264.0.0&type=5 "When setting up Sales Cloud Einstein features, several important steps occur behind the scenes. If one of the steps isn’t successful, one or more features can’t be enabled. There are several ways to troubleshoot setup issues.")