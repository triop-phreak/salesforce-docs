---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff6bee214bf00111e9bfdd715efab483f455dc9a2eeb1794659645dab8138416
title: Launch the Salesforce Scheduler Setup App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_ls_setup_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_ls_setup_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 391703b7551da9f6443bbb7cc560f78e4b836630f479c59cf6a647b0be552b87
description: The Salesforce Scheduler Setup app provides all the Salesforce Scheduler resources in one place (in the form of object tabs) and makes it easier for administrators to create, configure, and manage those resources. Assign the Salesforce Scheduler Setup app to the user profile of your admin who will create and manage Salesforce Scheduler resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Launch the Salesforce Scheduler Setup App

The Salesforce Scheduler Setup app provides all the Salesforce Scheduler resources in one place (in the form of object tabs) and makes it easier for administrators to create, configure, and manage those resources. Assign the Salesforce Scheduler Setup app to the user profile of your admin who will create and manage Salesforce Scheduler resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18919e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18919e66 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18919e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18919e66 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18919e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Ensure that the Salesforce Scheduler admin profiles in your org have access to the Salesforce Scheduler Setup app.
    1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
    2. In Lightning Experience App Manager, click the dropdown arrow next to Salesforce Scheduler Setup, and then select **Edit**.
    3. In App Settings, click **User Profiles**.
    4. Move the desired user profiles to Selected Profiles and save the changes.
2. From the App Launcher, find and open the Salesforce Scheduler Setup app.
    
    By default, the Salesforce Scheduler Setup app includes these tabs:
    
    - Salesforce Scheduler Setup Assistant
    - Service Territories
    - Service Resources
    - Work Type Groups
    - Work Types
    - Operating Hours
    - Service Appointments
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)
    
    Tip If you can’t see an object tab, ensure that the tab visibility for that object is set to Default On in your user profile.