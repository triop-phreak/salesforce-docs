---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e556d7af9b3387afead6ca3a4149a4e9493ecb04eaa60930ea97582b43ea3883
title: Explore the Salesforce Scheduler Setup Assistant (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10073634fe6a57ac5da09c6a1f56176a055913c3a63f5dff42ba3240d5b76c9f
description: The Salesforce Scheduler Setup app includes a Salesforce Scheduler Setup Assistant tool that you can use to perform key setup tasks, including assigning permission sets, creating appointment resources, and embedding appointment scheduling into leads and referrals, cases, opportunities, and accounts. Alternatively, you can perform these tasks from Setup and object tabs in the Salesforce Scheduler Setup app.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Explore the Salesforce Scheduler Setup Assistant (Optional)

The Salesforce Scheduler Setup app includes a Salesforce Scheduler Setup Assistant tool that you can use to perform key setup tasks, including assigning permission sets, creating appointment resources, and embedding appointment scheduling into leads and referrals, cases, opportunities, and accounts. Alternatively, you can perform these tasks from Setup and object tabs in the Salesforce Scheduler Setup app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61276e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61276e66 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61276e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61276e66 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61276e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_warning.png)

Warning Salesforce Scheduler Setup Assistant isn’t supported on the Salesforce mobile app. Attempts to use the assistant on the mobile app can result in exceptions.

If the Salesforce Scheduler Setup Assistant tab doesn't appear on the Salesforce Scheduler Setup app nav bar, manually add the tab to the nav bar.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important

- Enable the Salesforce Scheduler Setup Assistant tab only in a production org. In any other org, the setup assistant doesn’t work as expected.
- The Salesforce Scheduler Setup Assistant is recommended for admin users. Before enabling the Salesforce Scheduler Setup Assistant tab for non-admin users, grant them the object access necessary to create and edit Salesforce Scheduler objects. Also make sure that non-admin users understand that they can’t set up permissions.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. On the Lightning Experience App Manager Setup page, edit the Salesforce Scheduler Setup app.
3. Select **Navigation Items**.
4. Move Salesforce Scheduler Setup Assistant to Selected Items, and then click **Save**.
5. From the App Launcher, find and open the Salesforce Scheduler Setup app.
6. Click the Salesforce Scheduler Setup Assistant tab.
    
    If you don’t see the Salesforce Scheduler Setup Assistant tab, enable it for your profile.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile that you want to update.
    3. Under Tab Settings, for Salesforce Scheduler Setup Assistant, select **Default On**, and then save the changes.

Here’s what you see on the Salesforce Scheduler Setup Assistant tab.![Salesforce Scheduler Setup Assistant with callouts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_232_setup_assistant_steps.png)

- To see a built-in example of an appointment, click **View Sample Appointment** (1).
- Click the link below a setup item (2) to see help on that topic.
- Click the button next to a setup item (3) to perform that step.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important With the Salesforce Scheduler Setup Assistant tool, you can quickly create resources, but you can’t always configure them from within the tool. For example, by clicking Set Up Operating Hours, you can create operating hours. However, to assign those operating hours to a work type, service territory, or service territory member, you must use the Operating Hours field on that work type, service territory, or service territory member record page.

#### See Also

- [Manage Business Information in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up.htm&release=264.0.0&type=5 "Manage information related to your business and stakeholders, such as service locations, resources, skills, topics, and appointment templates. To use your company’s terminology, change tab names and field names.")