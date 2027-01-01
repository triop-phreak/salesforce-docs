---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e838ad7464edbd4913d1f0d49f76e89eb25284793c6678b28900e99d14de08fb
title: Create an App to Get Recommended Services and Drugs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligence_services_pathway_and_bundling_recommendations_create_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_create_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72151ef59b4b67ed30c91dcbf08daf5b536122b2a48f46a08968240c0f5ec125
description: Use the Services Pathway and Bundling Recommendations template to create an app that generates a list of services that are likely to be included in authorization requests.
products:
  - Health
release: "264"
---
# Create an App to Get Recommended Services and Drugs

Use the Services Pathway and Bundling Recommendations template to create an app that generates a list of services that are likely to be included in authorization requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
                Revenue Intelligence for Health license</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83802e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83802e66 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83802e66 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Services Pathway and Bundling Recommendations**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
    
    1. If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. Select the number of days that you want to get the list of recommended services and drugs for, and then click **Looks good, next**.
    
    The services pathway recommendations are generated for the selected number of days in the future for authorization requests.
7. Enter a name for your app, and then click **Create**.
    
    Creating the app takes a few minutes.
8. To view your app after the process is complete, refresh the page.

The app now runs preconfigured recipes to create historical, example, prediction, and recommendation datasets, and dashboards.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The Einstein Discovery model that gets the predictions runs only when:

- A minimum of 400 records are available for filtering in the example dataset, and
- After filtering the example dataset based on the app settings, a minimum of 100 records have the target variable and 100 records don't have the target variable.
- Members with a single primary diagnosis have multiple related care request records.

#### See Also

- [Create Apps from CRM Analytics Templates](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)