---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7a69dad43b881cfe0d2784a491f3cc37de870af689f584ea199ac43f7463d41
title: Create and Share the Policy Renewal Prediction App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_create_policy_renewal_prediction_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_policy_renewal_prediction_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c263acb4357975220820d2695ab2985ef1c7c8c515f2cbb585aafe4a3923e268
description: Perform these steps to create and share an app using the Policy Renewal Prediction template.
products:
  - Financial Services
release: "264"
---
# Create and Share the Policy Renewal Prediction App

Perform these steps to create and share an app using the Policy Renewal Prediction template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> for Insurance is enabled and Vlocity Insurance is installed</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37523e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37523e64 ">To create the Policy Renewal Prediction app</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37523e64 ">CRM Analytics Plus Admin and FSC Analytics Admin</td>

        </tr>
      </tbody>
    </table>

1. Go to Analytics Studio.
2. Click **Create**, and then select **App**.
3. Select **Policy Renewal Prediction**, and then click **Continue**.
4. Take a quick look at the template preview page, and then click **Continue**.
    
    CRM Analytics performs a compatibility check of your org’s data and, if any errors are found, shows error messages with instructions on how to fix them.
5. If issues are found, fix the issues, and then try to create the app again.
6. If the data check is completed without any issues, click **Looks good, next**.
7. Select the period of Einstein Discovery to aggregate data and train the predictive model, and then click **Looks good, next**.
8. Select the fields with data that can improve the prediction, and then click **Looks good, next**.
    
    By default, Analytics selects commonly used fields.
9. Name your app, and then click **Create**.
10. To see the status of app creation, go to the next page.
    
    The process takes a minute or two.
11. After the app is created, to see your app, refresh the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you see an error that the Analytics Integration User doesn't have access to selected fields, edit Salesforce field-level security to give the Integration User the required access.

Now that you’ve created the app, share the app with users in your company.

You can share the app only with Vlocity users who are assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. If you navigated away from CRM Analytics Studio, return to it, select **All Items**, and then find your app.
2. Open your app.
3. Click the **Share** icon.
4. Find other users in your org by using the search field under **Invite others:**.
5. Select a role for the selected user: Viewer, Editor, or Manager.
6. Click **Add**, and then save your changes.