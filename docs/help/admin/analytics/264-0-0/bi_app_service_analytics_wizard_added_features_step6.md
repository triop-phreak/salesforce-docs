---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87fa6881b072e5cfb430c5f6d328610126492bd1cffc44ff1b88c6070caa3eb2
title: Questions About Features Added to Service Analytics; Custom Wizard Step 6 of 6
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_wizard_added_features_step6.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_added_features_step6.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bddb98bc39f8507bf2c84cd6ea07afa9a918283e915d79f945fa7c46c1abac4f
description: Provide more specifics about how Service Analytics uses data from the features you add to the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Questions About Features Added to Service Analytics; Custom Wizard Step 6 of 6

Provide more specifics about how Service Analytics uses data from the features you add to the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121642e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121642e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121642e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121642e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121642e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This page is labeled _Step 6 of 6_, even though it’s the third page of questions you see after you select custom create. This step is the last of six for creating Service Analytics with the custom option.

Most of the questions on this page appear only if you add CSAT and knowledge features to your app. See [Use the Service Analytics Wizard Custom Create Option.](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_custom.htm&release=264.0.0&type=5 "Custom app creation gives you fine-grained control over Service Analytics features and data.") Follow the instructions carefully to assure success.

- Question 1, required. You see this question only if you add CSAT to your app. Asks which object you use to track CSAT. Service Analytics defaults to **Cases**. If you use a different object to track CSAT, select it from the pick list and answer the additional questions that appear.
- Question 2, required. You see this question only if you add CSAT to your app. Asks you to select the field from the object selected in Question 1 you use to track CSAT.
    - Question 2a, required. You see this question only if you select an object other than Cases in Question 1. Service Analytics has to create a join between that object and Cases for you to see CSAT data in dashboards. (For an example, see [Set Up Service Analytics CSAT Metrics: Example](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_configurator_csat_example.htm&release=264.0.0&type=5 "This scenario provides details to help you answer questions about CSAT data in Step 6 of the Service Analytics configuration wizard.").) Enter the API name the field where you store case identification information. Usually, that’s the **Id** field, in which case you enter Id.
        
        If it’s a field other than **Id**, find the API name for the field. Go to **Setup—>Cases—>Fields**. In the top chart showing standard fields, the field name column shows the API name. For example **IsSelfServiceClosed** is the API name for the **Closed by Self-Service User** field. The chart further down for custom fields includes an API Name column.
    - Question 2b, required. You see this question only if you select an object other than Cases in Question 1. Determine which field from the object selected in Question 1 to use for the other side of the join with the Cases object. Use the field that contains case identification. Enter the API name for the field here.
- Question 3, required. You see this question only if you added knowledge to your app. Asks about the article type you want to see data about in Service Analytics dashboards. Choose only a single article type. To see the names of article types in Service Cloud, go to Salesforce Setup and enter knowledge in the Quick Find box.
- Question 4, required. You always see this question in the wizard. Gives you the option of having CRM Analytics check to see if data in your org supports the answers you select. We recommend that you select **Yes** and run the check, because app creation fails if your org doesn’t contain the right data. CRM Analytics displays an error message that tells you what to fix. Make any required changes in Salesforce, refresh your browser cache, and come back to the wizard and finish creating your app.

#### See Also

- [Set Up Service Analytics CSAT Metrics: Example](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_configurator_csat_example.htm&release=264.0.0&type=5 "This scenario provides details to help you answer questions about CSAT data in Step 6 of the Service Analytics configuration wizard.")