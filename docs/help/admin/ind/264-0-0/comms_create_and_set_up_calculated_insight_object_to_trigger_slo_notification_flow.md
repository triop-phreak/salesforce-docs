---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c561e4944f09db43303ec036a82d7a945a9d2c2f0b96cb60d24a5799142f0d5e
title: Create and Set Up Calculated Insight Object to Trigger Service Level Objective Notification Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_and_set_up_calculated_insight_object_to_trigger_slo_notification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_and_set_up_calculated_insight_object_to_trigger_slo_notification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebba44b907a2da12e7fe6fac7ae2e914547800ab92b98ec0c715cb62dde34556
description: To get real-time insights based on your business data, create a calculated insight object and use them to trigger service level objective notifications flow.
products:
  - Communications
release: "264"
---
# Create and Set Up Calculated Insight Object to Trigger Service Level Objective Notification Flow

To get real-time insights based on your business data, create a calculated insight object and use them to trigger service level objective notifications flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10075e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10075e71 ">To create and setup calculated insight object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10075e71 ">
              <p>Salesforce org: Communications Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><samp class="parmname">Data 360</samp> org: Data Cloud Admin OR Data Cloud User</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Calculated Insight Object in Data 360

To generate real-time insights based on your business data, create a calculated insight object. Use SQL expressions to create custom queries and generate insights relevant to your business. Schedule the calculated insight object to run at regular intervals and publish the results to make them available to your users.

1. From the App Launcher, find and select **Data Cloud**.
2. Click the **Calculated Insights** tab.
3. To create insights, click **New**.
4. On the New Streaming Insight page, select **Create with SQL Expression**, and then click **Next**.
5. On the New Insight page, enter the insight name.
6. Enter your SQL query, and click **Activate**.
7. Schedule the calculated insights based on your requirements, and click **Enable**.
8. To publish the calculated insights, click **Publish Now**.

## Use a Calculated Insight Object to Trigger Service Level Objective Notification Flow

When a service level objective is breached, use the calculated insights object to trigger a flow to send an email notification to the user with the SLO breach, and open an engagement record in the Communication Service Control Timeline component. You can also modify the email notification template to include relevant information about the service level objective breach.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. From the list of flows, click **Process Asset SLO Breach Tasks**.
3. From the Save As New Version dropdown, click **Save As New Flow**.
4. Enter a name for the flow label.
5. Save your changes.
6. Click the **Start** element, and then click **Edit**.
7. Enter the name of the calculated insights object that you’ve created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note You can enter only the active calculated insight object.
8. Open the toolbox.
9. To modify the text for email notifications, under the Text Templates section, select the required template.
10. In Body, enter the required text for email notifications.
11. Save your changes, and then click **Activate**.