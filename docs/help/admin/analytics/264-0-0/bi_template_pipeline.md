---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a364e2da048340eedbd2923955f594cf2cf7abc0f5326362e6096518977fd12
title: Pipeline Analytics Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_pipeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_pipeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f8ba6a6d62c0e8544ddd74851a02f17ec6a6589c56605938025f06ca207d00d
description: Use Pipeline Analytics to plug your pipeline snapshot data into a ready-made waterfall dashboard. You get instant insight into how the pipeline changes between two snapshots.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Pipeline Analytics Template

Use Pipeline Analytics to plug your pipeline snapshot data into a ready-made waterfall dashboard. You get instant insight into how the pipeline changes between two snapshots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114808e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114808e34 ">To create and manage the Pipeline Analytics app:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114808e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114808e34 ">To use the Pipeline Analytics app:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114808e34 ">Use CRM Analytics Templated Apps</td>

        </tr>
      </tbody>
    </table>

Use the Pipeline Analytics template to create a waterfall dashboard from snapshotted pipeline data. You can use a dataset created using the Snapshot Analytics template, another snapshotted Salesforce object, a trended pipeline report, or even a snapshot of a CSV file with pipeline data. The template’s configuration wizard takes you through a step-by-step process to make it easy to get a cool waterfall chart showing your pipeline. You don’t have to manually import data or create a dashboard from scratch in CRM Analytics Studio. CRM Analytics does the work for you.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important See [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.") for general app creation procedures for all CRM Analytics templated apps. The information here provides specifics about creating and using the Pipeline Analytics app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Analytics App and Template functionalities included as a part of CRM Analytics are only available in English.

## Org Requirements

Your org requires the following before you can create an app from the Pipeline Analytics template:

- Make sure you and all app users have the CRM Analytics license.
- Make sure you and others who create the app have the ‘Use Any API Client’ permission. Without that permission, you may not see the datasets you want to use for the app in the wizard. To assign that permission, request API Access Control from Salesforce Customer Support. [See Restrict Access to APIs with Whitelisted Connected Apps](https://help.salesforce.com/articleView?id=security_api_access_control_all_users.htm&type=5&language=en_US).
- A snapshotted dataset with pipeline data. It’s recommended that you use the Snapshot Analytics template to snapshot the dataset, but any other snapshotted dataset can work. The source of your data can be any of the following, as long as it’s imported to a CRM Analytics dataset:
    - Data from the standard Salesforce Opportunities object.
    - Data from a trended pipeline report.
    - Data from another standard or custom object.
    - Data from a CSV or some external tool.
- The dataset you use in the waterfall must include fields that contain the following data or app creation fails.
    - Amount (measure)
    - Is closed (yes/no; boolean)
    - Is won (yes/no; boolean)
    - Unique ID
    - Close date (dimension)
    - Snapshot date

## The Pipeline Analytics Configuration Wizard

Answer the questions in the eight questions in the wizard to select a dataset and fields required to create the waterfall.

- Choose dataset. Choose a snapshotted dataset with your pipeline data. If the dataset doesn’t contain pipeline data, the remaining questions don’t list the fields required to create the waterfall.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important If you don’t see the dataset you want to use in the wizard, be sure you have the ‘Use Any API Client’ permission. See _Org Requirements_, above.
- Select field that contains total amount.
- Select the dimension field with opportunity close date.
- Select the boolean field that indicates if an opportunity is open or closed.
- Select the boolean field that indicates if an opportunity is closed won or closed lost.
- Select the field that contains the unique idea for an opportunity.
- Select the field that contains the date of the snapshot date.
- Select fields to use as filters in the dashboard. Values in those fields appear as filter options at the top of the dashboard. The dashboard also uses field names as column headers in a values table at the bottom of the dashboard. Select up to six fields

## Use Pipeline Analytics

![The Pipeline CRM Analytics app waterfall chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_pipeline_waterfall.png)

Open the app.

- From the app picker ![The Lightning Experience app picker](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/app_launcher_icon.png), select **CRM Analytics Studio** to open the CRM Analytics home page.
- Under **Browse** in the left column, select **All Items**.
- Select the **Apps** tab, then click your app to open it. If you can’t immediately find it, consult your Salesforce administrator to find out the name they gave it when creating the app.

Change filter selections in the Pipeline Analytics dashboard to dig deeper into your pipeline. Available filters depend on your selections in the last question of the wizard. Here you can see five of possible six filters, as follows:If you don’t see the filter selections you need to analyze the pipeline, create the app again using different selections in that last wizard question.

- **Account Name**: View pipeline for selected account.
- **Name**: View pipeline by named opportunity.
- **StageName**: View pipeline by sales stage, such as Closed Won or Closed Lost.
- **ForecastCategory**: View pipeline by forecast category, such as Best Case, Commit, or Closed.
- **Snapshot Date**: View pipeline as of a specific date.