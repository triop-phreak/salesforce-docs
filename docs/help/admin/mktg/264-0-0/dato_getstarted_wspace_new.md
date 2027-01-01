---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea8b3078c856b19e818a7c35b37546230673b3650466fdd73adecd5cdd7e32e5
title: Set Up Your First Workspace in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_wspace_new.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_wspace_new.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23907bb180a6f32d8c205a8df2a1b6b4a99796e9bab2cc3b358ce8db9ae930f6
description: After your Marketing Cloud Intelligence account is provisioned, you can now start setting up your workspace. A Marketing Cloud Intelligence account is divided into workspaces. Each workspace is a separate working environment with its own permissions. When you make changes, the changes are applied only to the workspace that you’re working in.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Your First Workspace in Marketing Cloud Intelligence

After your Marketing Cloud Intelligence account is provisioned, you can now start setting up your workspace. A Marketing Cloud Intelligence account is divided into workspaces. Each workspace is a separate working environment with its own permissions. When you make changes, the changes are applied only to the workspace that you’re working in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66316e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66316e38 ">To set up a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66316e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

By default, a workspace can have up to 50 million rows. If you exceed this amount, an error message appears, and you can’t create the workspace. To increase the number of rows, contact your Marketing Cloud Intelligence representative.

1. Log in to Marketing Cloud Intelligence with your username and password. The first time you log in, the Welcome screen appears.
    
    ![welcome\_screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_welcome.png)
2. To add your first workspace, click the **Click here** link.
3. Enter these details.
    
    ![new\_workspace\_settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/getstarted/dato_getstarted_new_ws_general.png)
    
    1. **Name**–Enter your workspace name. (1)
    2. **Vertical**–Select the targeted market that’s relevant to your workspace. (2)
    3. **Currency**–The default behavior is to inherit the currency settings from the account. If you require a different currency, select it from the dropdown list. Cost data uploaded to the workspace is converted according to the workspace’s currency. (3)
    4. **First Day of Week**–Set the first day of the week. By default, it’s set to Monday. (4)
    5. **Culture**–Select the country to define how numbers are displayed in the platform. For example, 100,000 for United States, 100.000 for Germany. (5)
    6. **Timezone**–The time zone affects notifications and automatic scheduling, like report scheduling. Data stream updates are performed at 6:00 AM in the workspace’s time zone. (6)
    7. **Apply Blind Periods**–Blind periods are time periods when users with analyst and viewer roles can’t see the updated data in the workspace. If you’re using a blind period, enter the number of days the period lasts. (7)
4. Save your workspace. You can now add users and upload your data.

#### See Also

- [Add a User in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_setup_customize_add_users.htm&release=264.0.0&type=5 "When you add users, you can specify their user role and permissions to control which actions they can take and which features they have access to.")
- [Uploading Data in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data.htm&release=264.0.0&type=5 "One of the most crucial steps when working with Marketing Cloud Intelligence, is uploading data. Since Marketing Cloud Intelligence supports numerous types of data, you can choose from many different ways to upload it. During the upload stage, you can map your data to determine which fields appear in Marketing Cloud Intelligence, and you can even create custom calculated fields to get the most out of your data. All these actions are done in the Connect & Mix tab.")