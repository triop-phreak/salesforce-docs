---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf53d5bf3286dbde027f7b4bcab64087389c2c52eff914c73e6616387865ea1
title: Create an App to Get Predicted SLA Breaches for Prior-Authorization Reviews
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_sla_breach_likelihood_prior_authorization_review_create_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_create_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 821192bba4346354066c86ccd2bb0525d110bbede077e50ca539a66ae6e5c40f
description: Use the Prior-Authorization Review SLA Breach Likelihood template to create an app that provides prediction scores about the likelihood of prior authorization requests breaching service-level agreements.
products:
  - Health
release: "264"
---
# Create an App to Get Predicted SLA Breaches for Prior-Authorization Reviews

Use the Prior-Authorization Review SLA Breach Likelihood template to create an app that provides prediction scores about the likelihood of prior authorization requests breaching service-level agreements.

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
                Revenue Intelligence for Health license and the CRM Analytics for Healthcare license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210869e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210869e66 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210869e66 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Prior-Authorization Review SLA Breach Likelihood**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics runs a compatibility check of the data in Salesforce.
    
    1. If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. Configure these settings in the Care Request Workflow Dates & Tolerance Limit section:
    1. Select a field that stores the start date and time of prior authorization requests.
    2. Select a field that stores the end date and time of prior authorization requests.
    3. Select the number of minutes that prior authorization requests can take beyond the end date and time without breaching the SLA.
        
        For example, if you select 30 minutes, prior authorization requests that exceed 30 minutes after the due date and time are considered as breaching the SLA.
    4. Click **Looks good, next**.
7. Select fields with data that can improve your predictions and click **Looks good, next**.
8. Enter a name for your app, and then click **Create**.
    
    Creating the app takes a few minutes.
9. To view your app after the process is complete, refresh the page.

The app now runs preconfigured recipes to create example, prediction, and predicted score datasets, and a dashboard.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The Einstein Discovery model that gets the predictions runs only when:

- A minimum of 400 care request records are available for filtering, and
- After filtering care request records based on the app settings, a minimum of 100 care request records that breached the SLA and 100 request records that haven’t breached the SLA are available.

#### See Also

- [Create Apps from CRM Analytics Templates](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)