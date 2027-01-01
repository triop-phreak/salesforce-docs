---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ab309a673356c37201db8435bc602e3bfb31bcfd1ae64e9a724a7fa1701f8f
title: Create a Mobile Publisher Project for Salesforce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_create_project.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_create_project.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668acb0bd2106155980618ee24968033a8e2fe71a472329d6674a4f5f12ff78a
description: Start a Mobile Publisher project for Salesforce app and manage both Android and iOS branded apps.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Mobile Publisher Project for Salesforce App

Start a Mobile Publisher project for Salesforce app and manage both Android and iOS branded apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3395e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3395e65 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3395e65 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note Your organization must license Salesforce Mobile Publisher in order to use the feature. Contact your Salesforce sales rep for more information.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
    
    ![The mySalesforce landing page in Salesforce Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/mys1_branded_apps_landing_page.png)
2. Click **Create New App**.
3. Choose the Salesforce mobile app to brand (only one app can be branded per org).
    
    ![Mobile Publisher App Picker](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_picker_sfdc.png)
4. Enter a name for the Mobile Publisher project. You can’t edit the project name after you set it. This name is for internal reference only; it doesn’t display publicly in Google Play or the App Store.
    
    ![Naming Mobile Publisher Project](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_project_name.png)
5. Click **Next**.
6. In the **Set Up the Mobile App** section, click **Start**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note The setup process for new apps made with the External Client Apps framework is divided into three sections: **Set Up the Mobile App**, **Set Up an External Client App**, and **Request the App Binary**. If you select the **Binary upload** or **Fully Managed** distribution methods when creating your app, you also see a fourth section, **Submit the App**.

When you’re done creating the Mobile Publisher project, you can manage the Android and iOS apps that are part of your project.

![mySalesforce project](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/mys1_branded_apps_empty_state.png)

Each application store—Google Play and the App Store—requires a different set of information in order to publish an app.

- **[Enter Information and Upload Assets for Your App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_enter_info.htm&release=264.0.0&type=5)**  
    Customize your app’s appearance, including app icon, loading page logo, and header background color, and much more so that the app matches your company’s branding.