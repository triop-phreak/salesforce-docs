---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7701940005707aab29f34d40c085802df33343c0f19bd8ad7b03dc05d7757c6e
title: Create Engagement Channel Types for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointment_management_create_engagement_channel_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_create_engagement_channel_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0730b0245f833daf7f8cff942bbf62909a5e9df247264f7f18d7ad182018bc
description: Engagement channels are mediums, such as Phone, Video, and In Person that practitioners use to conduct appointments with patients. To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types. If you already set up engagement channel types when you configured shifts for Salesforce Scheduler, you can skip this task.
products:
  - Health
release: "264"
---
# Create Engagement Channel Types for Intelligent Appointment Management

Engagement channels are mediums, such as Phone, Video, and In Person that practitioners use to conduct appointments with patients. To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types. If you already set up engagement channel types when you configured shifts for Salesforce Scheduler, you can skip this task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149400e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149400e60 ">To configure appointment management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149400e60 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, click **Engagement Channel Types**
2. Click **New**.
3. Enter a name for the engagement channel.
4. Select a contact point type from the dropdown list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The values Phone, Video, In Person, and None are supported.
5. Select **Active**.
6. In the Usage Type list, move the Salesforce Scheduler value to the chosen list.
7. **Save** your work.