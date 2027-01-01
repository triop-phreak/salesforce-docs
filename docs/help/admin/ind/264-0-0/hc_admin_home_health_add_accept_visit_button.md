---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eda61ef4adc49ae46b8db58327370f23cb596b68188dd18ea34a0d00bece8233
title: Add the Accept Visit Button to the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_add_accept_visit_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_add_accept_visit_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983d5434c820f3b92394ab01d8dfff25482b03357090b939d0dbfdfc6167444d
description: Update the Schedule Broadcast Appointment object’s page layout with the Accept Visit Lightning and Mobile action. Your care resources can then accept broadcasted visits using this quick action button from their Field Service Mobile app.
products:
  - Health
release: "264"
---
# Add the Accept Visit Button to the Mobile App

Update the Schedule Broadcast Appointment object’s page layout with the Accept Visit Lightning and Mobile action. Your care resources can then accept broadcasted visits using this quick action button from their Field Service Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184124e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184124e60 ">To modify object configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184124e60 ">Health Cloud Foundation Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to the Object Manager and find **Schedule Broadcast Appointment**.
2. Click **Page Layouts** and open **Schedule Broadcast Appointment Layout**.
3. Select **Mobile & Lightning Actions**.
4. In the Salesforce Mobile and Lightning Experience Actions section, click **override the predefined actions**, and then drag the **Accept Visit** quick action to this section.
5. Save your changes.

Your users now see the Accept Visit button in their mobile app and can easily accept the visits that align with their schedule and preference.

#### See Also

- [_Salesforce Help_: Broadcast Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_broadcast_visits.htm&type=5&language=en_US)
- [_Salesforce Help_: Accept Broadcasted Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_accept_broadcasted_visits.htm&type=5&language=en_US)