---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58a80d6effca8aedd303616fab8df8edbb4d32a5df231605287e2373cde6b4b5
title: Create an App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b104fd263dc1954385ccaa07d9778d3523fad0e4115efedd52f93dac359072f8
description: Create an app to organize and contain any combination of lenses, dashboards, and datasets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create an App

Create an app to organize and contain any combination of lenses, dashboards, and datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66092e72">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66092e72 ">To create an app:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66092e72 ">Create CRM Analytics Apps</td>

            </tr>
          </tbody>
        </table>

1. On the home page, click **Create**.
2. Select **App**.
3. Click **Create Blank App**, and then click **Continue**.
    
    To start from a template, see [Create Apps from CRM Analytics Templates](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.").
4. Enter the name of your app, and click **Create**.
    
    Your app is created and displayed in a new tab. You can now save lenses, dashboards, and datasets in the app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note App names have a 40 character limit.
5. Click the **Details** sub-tab.
6. Add a description of the app’s purpose and contents so that your colleagues understand how to use the data.
    1. Click the pencil icon in the description field.
    2. Type a description.
        
        The description is automatically saved.
7. Change the app’s default icon to make it easier to distinguish from other apps.
    1. Click the default icon.
    2. Select an icon from the gallery.
        
        The new icon is automatically saved.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important When users are deactivated, they lose share and delete access to all apps they manage. To avoid "stranding" an app, be sure that manager access is assigned to at least one active user BEFORE deactivating the user who's the manager of the app.