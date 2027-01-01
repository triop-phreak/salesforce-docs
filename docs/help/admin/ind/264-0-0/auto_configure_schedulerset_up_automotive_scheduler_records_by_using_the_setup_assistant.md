---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d94431eafd0deb98c288c5546c2ab8f18346d9065b1657264b9ed76806e4b2bb
title: Access the Salesforce Scheduler Setup Assistant in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerset_up_automotive_scheduler_records_by_using_the_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_automotive_scheduler_records_by_using_the_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a96ae13fab232fb91568d77a19c5bbfe3fd146b083aa177db9bd80990f0d9b4
description: Get up and running with all necessary setup and prework for scheduling appointments with the Salesforce Scheduler Setup App. The Salesforce Scheduler Setup app includes a Setup Assistant tool that you can use to perform key setup tasks. The guided flow helps you complete tasks in the recommended sequence and you can also find articles related to each task.
products:
  - Automotive
release: "264"
---
# Access the Salesforce Scheduler Setup Assistant in Automotive Cloud

Get up and running with all necessary setup and prework for scheduling appointments with the Salesforce Scheduler Setup App. The Salesforce Scheduler Setup app includes a Setup Assistant tool that you can use to perform key setup tasks. The guided flow helps you complete tasks in the recommended sequence and you can also find articles related to each task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91809e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91809e63 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91809e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To ensure that users such as territory managers, sales managers, and service managers in your org have access to the Salesforce Scheduler Setup app, follow these steps:
    
    1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
    2. In Lightning Experience App Manager, click the dropdown arrow next to Salesforce Scheduler Setup, and then select **Edit**.
    3. In App Settings, click **User Profiles**.
    4. Move the required user profiles to Selected Profiles and save the changes.
    5. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    6. Click the profile that you want to update.
    7. Under Tab Settings, select **Default On** for the following objects, and then save the changes.
    
    - Service Territories
    - Service Resources
    - Work Type Groups
    - Work Types
    - Operating Hours
    - Service Appointments
2. To ensure that territory managers, sales managers, and service managers in your org have access to the Salesforce Scheduler Setup Assistant, follow these steps:
    1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
    2. On the Lightning Experience App Manager Setup page, edit the **Salesforce Scheduler Setup** app.
    3. Select **Navigation Items**.
    4. Move **Salesforce Scheduler Setup Assistant** to Selected Items, and then click **Save**.
    5. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    6. Click the profile that you want to update.
    7. Under Tab Settings, for Salesforce Scheduler Setup Assistant, select **Default On**, and then save the changes.
3. To access the Salesforce Scheduler Setup app and the assistant, follow these steps.
    1. From the App Launcher, find and open the **Salesforce Scheduler Setup** app.
    2. Click the **Salesforce Scheduler Setup Assistant** tab.