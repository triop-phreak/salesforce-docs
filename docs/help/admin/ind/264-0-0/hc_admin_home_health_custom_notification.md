---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971e9fb7c61e36af4432b69c8d8a5105bbb327845cbe8c10e948214d22d2b193
title: Create a Custom Notification for Dependent Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_custom_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffc67c8eaf7b238d5a028d0d19a210a533a3f1bf6c8c460c70fdb680f81aaf84
description: Create a custom notification to send in-app notifications about dependent visits. When schedulers create dependent visits, the Create Home Visit Dependency flow creates the appointment dependency record and uses this custom notification to send a success notification. However, if the record creation fails, the flow sends a failure notification instead so that schedulers can manually create the appointment dependency record.
products:
  - Health
release: "264"
---
# Create a Custom Notification for Dependent Home Visits

Create a custom notification to send in-app notifications about dependent visits. When schedulers create dependent visits, the Create Home Visit Dependency flow creates the appointment dependency record and uses this custom notification to send a success notification. However, if the record creation fails, the flow sends a failure notification instead so that schedulers can manually create the appointment dependency record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142987e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142987e63 ">To create a custom notification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142987e63 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Notifications, and select **Custom Notifications**.
2. Click **New**.
3. Enter the custom notification details.
    - Name: **Home Health Dependent Visits**
    - API Name: **Home\_Health\_Dependent\_Visits**
4. Select **Desktop**, and then click **Save**.

The Create Home Visit Dependency flow uses this custom notification for sending notifications to schedulers.

#### See Also

- [_Salesforce Help_: Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&type=5&language=en_US)