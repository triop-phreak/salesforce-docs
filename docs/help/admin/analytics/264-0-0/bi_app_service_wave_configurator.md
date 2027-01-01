---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e23d81ccb1e13cf4cc31313d20ff76e4dd6e7705828784100cc28a89ee962ce
title: Customize Service Analytics with the Configuration Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_wave_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f728118186020d0fd360b6d014cec86c7a2dc1723c881980d0675b16a6e0f9a
description: Create Service Analytics with the configuration wizard so the app reflects how your company prefers to view Service Cloud data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Customize Service Analytics with the Configuration Wizard

Create Service Analytics with the configuration wizard so the app reflects how your company prefers to view Service Cloud data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49585e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49585e34 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49585e34 ">Manage CRM Analytics Templated Apps</td>


          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49585e34 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49585e34 ">Edit CRM Analytics Dataflows</td>

          </tr>
        </tbody>
      </table>

When you start the app creation process, Service Analytics opens the configuration wizard. The wizard guides you through these steps.

1. Checks your org to be sure it meets minimum data requirements and to detect features that can be added to your app. The results let you know if you have to add data or change Salesforce settings to create the app. It also lets you know about available features.
2. Asks you to choose between basic and custom create options. Basic is intended for first-time app users, while custom lets experienced administrators fine-tune app setup.
3. Choose the basic option, and CRM Analytics creates the app quickly with default settings.
4. Choose custom and the wizard guides you through the steps to fine-tune your app.

- Add features to your app
- Answer a series of questions about how you use data in your org.

The following provide details about each using each part of the wizard. Read them in the order shown to get the best results when you create Service Analytics. Click the question mark ![Analytics wizard help icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_help_icon.png) in the top-right corner of each page of the wizard to see help for that page.

1. **[Service Analytics Wizard Data and Feature Check](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_data_feature_check.htm&release=264.0.0&type=5)**  
    At the start of app creation, Service Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.
2. **[Choose Service Analytics App Creation Options](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_options.htm&release=264.0.0&type=5)**  
    After Service Analytics checks your org’s data and features, choose between basics and custom app creation options.
3. **[Use the Service Analytics Basic Create Option](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_basic.htm&release=264.0.0&type=5)**  
    Select the basic app creation option when you create Service Analytics for the first time or when you want to create the app quickly.
4. **[Use the Service Analytics Custom Create Option](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_custom.htm&release=264.0.0&type=5)**  
    Custom app creation gives you fine-grained control over Service Analytics features and data.
5. **[How to Answer Service Analytics Custom Wizard Questions](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_guidelines.htm&release=264.0.0&type=5)**  
    After you add features to Service Analytics, the custom version of the configuration wizard asks you a series of questions about your data. Follow these general guidelines, and the specifics that follow, to get the best result.
6. **[Data Drill Down Questions, Service Analytics Custom Wizard Step 5 of 6](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_drilldown_step5.htm&release=264.0.0&type=5)**  
    Tell Service Analytics how you prefer to drill into data about cases, including category, type, severity, owner, and reason, and if they’re resolved at first contact.
7. **[Questions About Features Added to Service Analytics; Custom Wizard Step 6 of 6](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_added_features_step6.htm&release=264.0.0&type=5)**  
    Provide more specifics about how Service Analytics uses data from the features you add to the app.
8. **[Set Up Service Analytics CSAT Metrics: Example](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_configurator_csat_example.htm&release=264.0.0&type=5)**  
    This scenario provides details to help you answer questions about CSAT data in Step 6 of the Service Analytics configuration wizard.