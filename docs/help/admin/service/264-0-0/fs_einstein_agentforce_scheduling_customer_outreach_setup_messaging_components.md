---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3527a2402a92019098bb92b353b7a493066d66d191c9b6110ebe8bdb0517b878
title: Create the Messaging Components for Customer Outreach in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_customer_outreach_setup_messaging_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_customer_outreach_setup_messaging_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd9d9920c6cf0c9914e17205a9b0d3e4c2ed7b8b879084cc5f04691f22a7ce65
description: Set up a messaging component for every message that you want to send to your customers.
products:
  - Field Service
release: "264"
---
# Create the Messaging Components for Customer Outreach in the Legacy Agentforce Builder

Set up a messaging component for every message that you want to send to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140811e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140811e83 ">To create messaging components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140811e83 ">
              <p>Customize Application AND View Setup and Configuration</p>
              <p>OR</p>
              <p style="margin-bottom:0;">System
                Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Messaging and select **Messaging Components**.
2. Create your messaging components.
    1. Click **New Component**.
    2. Scroll down to select **Notification** and click **Next**.
    3. Enter the message that’s sent to your customers.
        
        You can edit this message to add parameters later on. At this point, just enter a temporary message to get to the next screen.
    4. Add an image and click **Next**.
    5. Give the component a name. The Developer Name is populated for you.
    6. Click **Done**.
    7. Repeat these steps for the remaining messaging components.
3. Add parameters and constants. See [Add Dynamic Content to Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_formulas.htm&type=5&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
    
    Tip Copy the names. You’ll need them when setting up the flow that notifies customers.
4. Edit the messaging components that you created to form your outgoing messages. For example, you can use these messages:
    
    For rebooking appointments—initial message:
    
    Hi `{!$Parameters.CustomerName}`,
    
    We apologize for the inconvenience, but we need to reschedule your upcoming `{!$Parameters.WorkType}` appointment on `{!$Parameters.DateTime}`.
    
    When are you next available for the appointment?
    
    Thank you,
    
    `{!$Constants.CompanyName}`
    
    For rebooking appointments—reminder message:
    
    Hi `{!$Parameters.CustomerName}`,
    
    Reminding you that we need to reschedule your upcoming `{!$Parameters.WorkType}` appointment on {!$Parameters.DateTime}.
    
    When are you next available for the appointment?
    
    Thank you,
    
    `{!$Constants.CompanyName}`
    
    For Asset Maintenance—initial message:
    
    Hi `{!$Parameters.CustomerName}`,
    
    According to maintenance plan `{!$Parameters.MaintenancePlanName}`, asset `{!$Parameters.AssetName}` is due for maintenance soon.
    
    When are you next available for the appointment?
    
    Thank you,
    
    `{!$Constants.CompanyName}`
    
    For Asset Maintenance—reminder message:
    
    Hi `{!$Parameters.CustomerName}`,
    
    Reminding you that according to maintenance plan `{!$Parameters.MaintenancePlanName}`, asset `{!$Parameters.AssetName}` is due for maintenance soon.
    
    When are you next available for the appointment?
    
    Thank you,
    
    `{!$Constants.CompanyName}`
5. Activate the components.

#### See Also

- [Get Started with Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_prepare.htm&language=en_US)