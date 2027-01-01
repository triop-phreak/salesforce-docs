---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12634af0b1cf77661fd4f1c1b292527cdab39716ce5f97b26bf30582ae578409
title: Create an App Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_create_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 687f28e4750268ad4e1f42f666afbd69a711605cdee25970945f19839e48d887
description: "App alerts are contextual notifications that appear in the Notifications experience and in specific areas of the application. When you create an alert, select a context type to control where the alert appears: Global, Object, and Tab. You can also include an additional message to provide links, actions, or tags that guide users toward their next steps."
products:
  - Life Sciences
release: "264"
---
# Create an App Alert

App alerts are contextual notifications that appear in the Notifications experience and in specific areas of the application. When you create an alert, select a context type to control where the alert appears: Global, Object, and Tab. You can also include an additional message to provide links, actions, or tags that guide users toward their next steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21990e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21990e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21990e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **App Alerts**.
2. Click **New**.
3. Enter a subject.
4. Select the type of alert.
    
    - **Notification**: Provides short, contextual updates about relevant actions or statuses.
    - **Recommendation**: Guides users toward the next best action or suggestion.
    - **Guided Action**: Directs users through specific tasks by using predefined instructions.
    - **Announcement**: Shares broad internal communication, such as home office announcements. For more information, see [Create Home Office Announcements](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_home_office_announcement.htm&type=5&language=en_US).
    
    If you set the alert type to None, the app alert is considered as a notification.
5. Select the display context type.
    
    - **Object**: Shows the alert on all the record pages of a specific object. After you select **Object**, specify the object name in the Display Context Name field. For example, enter Account so the app alert is visible on all Account pages.
        
        Note: Object type is supported only on mobile.
    - **Tab**: Shows the alert on a specific tab in the app. After you select **Tab**, specify the tab details in the Display Context Name field. There are three distinct naming conventions for tabs and you can refer to this table for examples.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d21990e181">Tab</th>
                <th class="slds-cell-wrap" scope="col" id="d21990e184">Pattern</th>
                <th class="slds-cell-wrap" scope="col" id="d21990e187">Example of Display Context Name</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d21990e181">Standard Tab</td>
                <td class="slds-cell-wrap" data-label="Pattern" headers="d21990e184">Prefix with “standard-"</td>
                <td class="slds-cell-wrap" data-label="Example of Display Context Name" headers="d21990e187">
                  <ul>
                    <li>standard-home</li>

                    <li>standard-Visit</li>

                  </ul>

                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d21990e181">Managed Package Tab</td>
                <td class="slds-cell-wrap" data-label="Pattern" headers="d21990e184">Prefix with the namespace</td>
                <td class="slds-cell-wrap" data-label="Example of Display Context Name" headers="d21990e187">
                  <ul>
                    <li>For Account, use lsc4ce__AccountFilter</li>

                    <li>For Calendar, use lsc4ce__Planner</li>

                    <li>For Intelligent Content, use lsc4ce__IntelligentContent</li>

                    <li>For Sales Data, use lsc4ce__SalesData</li>

                  </ul>

                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d21990e181">Custom Tab</td>
                <td class="slds-cell-wrap" data-label="Pattern" headers="d21990e184">No prefix</td>
                <td class="slds-cell-wrap" data-label="Example of Display Context Name" headers="d21990e187">Defined by admins </td>
              </tr>
            </tbody></table>
        
        Note: Tab type is supported only on mobile.
    - **Global**: Shows the alert across all pages.
        
        Note: Global type is supported only on mobile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note For Display Context Type, Global is selected by default. If you the field is left blank, alerts appear only on the home page.
6. Select the effective start date and time.
    
    Indicates the date and time from when the alert becomes visible to users.
7. If needed, in Valid Until Date, select the effective end date and time.
    - On mobile, notifications and recommendations are visible by default for up to 7 days from the effective start date, unless removed earlier by users.
    - If you don't set a value in the Valid Until Date field for web, alerts are visible indefinitely until the user marks them as Read.
8. If needed, in Additional Message, enter a JSON-formatted value that follows the supported scheme. The Additional Message field appears only on mobile.
    
    This field supports a JSON structure that enables deep links, external website links, action buttons, and tags on mobile. If the alert is actionable, define the action and mark it as Dismissed or Resolved using the actionName attribute in the JSON. For more information, see [Additional Message for App Alerts on Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&type=5&language=en_US).
9. If needed, enter a message. The Message field appears on both the web and mobile applications.
    
    Note: If you provide valid values in both the Message and Additional Message fields, only the content in the Additional Message field appears on mobile. To avoid inconsistencies between web and mobile displays, we recommend keeping the content in the Message and Additional Message fields consistent.
10. Save your changes.

#### See Also

- [Additional Message for App Alerts on Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&release=264.0.0&type=5 "Use the Additional Message field on App Alerts and Record Alerts to enhance alerts with structured, actionable content. This field supports formatted text, navigation links, external action buttons, and categorization tags in the alert. By supporting rich messaging and contextual actions, the field enables users to understand the notification and take the next step directly from the alert interface.")