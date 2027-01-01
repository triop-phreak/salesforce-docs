---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dde2697b40a725977fa8f7c44f0be229cb864d798503eb2ec500c8b5bfad8445
title: Customize the Dynamic Activity Composer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_dynamic_activity_composer.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_dynamic_activity_composer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62028edbadb66f1eda283b0a12a8369e97b20d86eb8b7e627c31ade9b1fe0813
description: Add actions to the dynamic activity composer though the page layout in the Salesforce Mobile and Lightning Experience Actions.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Customize the Dynamic Activity Composer

Add actions to the dynamic activity composer though the page layout in the Salesforce Mobile and Lightning Experience Actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103354e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103354e56 ">To add buttons to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103354e56 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

The primary action is available when the button is clicked. For email, custom actions, such as Email 1 and Email 2, are of type Email.

![Email dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_email.png)

For Log a Call, custom actions such as Log A Call 1 and Log A Call 2 are of type Log a Call.

![Log a call dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_log-a-call.png)

1. View the page layout for the object you want to update.
2. Make sure buttons for **New Task**, **New Event**, **Log a Call**, and **Send an Email** (not Send Email) are added to the Salesforce Mobile and Lightning Experience Actions section of the page layout.
3. Add additional custom actions to the page layout.
    
    Name your actions intentionally. The button name is from the name of the first button action that’s on the layout.
    
    If the global action is on the page layout, it's assigned as the default button action. For a custom action to appear as the default button action, remove the global action from the page layout. Otherwise, the custom action appears in the dropdown of that action type.
    
    New Task and New Event don’t have actions defined already. You can add custom actions.

Make sure your users have permission to create tasks and events, log calls, and send email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The **Send an Email** mobile action isn’t supported on cases.