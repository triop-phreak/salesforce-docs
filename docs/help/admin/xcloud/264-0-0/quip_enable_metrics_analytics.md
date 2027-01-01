---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb1f8bd834f05a3bf099ef575e1bb76a10e20298e989174c65d59f2ecd161ba4
title: Report on Quip Engagement with CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_enable_metrics_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_enable_metrics_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aca36a956ef384efc3a3967ede66a92dd029e0e299026fa3cd61f1bc952c3f7
description: Get metrics on how your users engage with templates and documents embedded in Salesforce and connect them to other data sources in CRM Analytics.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Report on Quip Engagement with CRM Analytics

Get metrics on how your users engage with templates and documents embedded in Salesforce and connect them to other data sources in CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28520e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28520e52 ">To use Quip Metrics in CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28520e52 ">CRM Analytics Growth or CRM Analytics Plus license</td>

          </tr>
        </tbody>
      </table>

Quip engagement metrics apply to templates and documents added to Quip Lightning components. Quip engagement metrics are turned on by default in all orgs with Quip enabled, except for Salesforce sandboxes. It takes 24 hours for metrics data to refresh.

1. Create the Quip Metrics permission set.
    1. In Setup, from the Quick Find box, enter Permission Sets.
    2. Click **New**. Enter a permission set name and set the license to **Analytics Cloud Integration User**.
    3. Save the action.
    4. Under System, click **System Permissions** and then **Edit**.
    5. Enable Quip Metrics and Quip User Engagement Metrics.
        
        Users assigned the Quip Metrics permission set can see all linked document titles, regardless of their individual access to them. Users assigned the Quip User Engagement Metrics permission set can see all linked document titles, regardless of their individual access to them. They can also see which users are interacting with documents associated with Salesforce records.
    6. Save the action.
2. Assign the Quip metrics permission set to the Analytics Integration User.
    1. From your new permission set, click **Manage Assignments**, then **Add Assignments**.
    2. Select **Integration User** and click **Assign**.
3. Create a dataflow in CRM Analytics and add Quip metrics.
    1. From the App Launcher, find and select **Analytics Studio**
    2. Click **Create**, and then **Dataset**.
    3. Select **Salesforce Data**.
        
        ![Salesforce Data option highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_new_dataset_tableaucrm.png)
    4. Enter a dataset name.
        
        ![New Dataset window with Add to new workflow selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_new_dataset_name.png)
    5. Click **Add to new dataflow** and enter a dataflow name. Click **Next**.
    6. To add Quip usage and user engagement metrics to your dataset, enter Collaboration.
4. Select the Quip engagement object you want to report on.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip Quip objects begin with Collaboration. [See Quip Engagement Objects.](https://help.salesforce.com/s/articleView?id=xcloud.quip_template_metrics.htm&release=264.0.0&type=5 "Use Quip engagement metrics in Lightning reports to measure which users are interacting with documents associated with Salesforce records, and how those users are interacting with them.")
    
    ![Collaboration metrics are listed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_tableau_crm_collaboration.png)
    
    1. Enter or select a Collaboration object and click **Next**.
5. Select the app you want to store your dataflow in and click **Create Dataset**.
    
    ![Select an app for your dataset picklist options shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_tableaucrm_app.png)
6. Select **sfdcDigest\_<collab metrics>**. To report on the Collaboration object’s fields, like Document Title or Last Modified by ID, click **Select Fields**.
    
    ![Select fields and sfdcDigest\_collabmetrics highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_tableaucrm_collab.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_important.png)
    
    Important Do not select the MayEdit field when reporting on Collaboration objects. Extracting data from this field can cause the dataflow to fail.
7. Save and propagate your field changes.
8. Run the dataflow. You can see when the dataflow has run from the Monitor section of the Data Manager. To get more information about your Quip metrics dataset, go to the Data section of the Data Manager.