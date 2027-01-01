---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: befee855fce8c5dcde07c23a6d9eda94545e4a7c301f0e1dfcf8eeab2d1f30f0
title: Accept Broadcasted Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_accept_broadcasted_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_accept_broadcasted_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 965e550777e5ae86fe724a32989502070c2904dddc2d78ce765a6b35e5a1e7f5
description: As a care resource, use your Field Service Mobile app to see a list of visits your scheduler broadcasted. Review the visit details and accept them if your schedule permits. When you accept a broadcasted visit, you play a key role in preventing no-shows and ensuring patients receive timely care.
products:
  - Health
release: "264"
---
# Accept Broadcasted Home Visits

As a care resource, use your Field Service Mobile app to see a list of visits your scheduler broadcasted. Review the visit details and accept them if your schedule permits. When you accept a broadcasted visit, you play a key role in preventing no-shows and ensuring patients receive timely care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240380e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240380e63 ">To accept broadcasted visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240380e63 ">Home Health Clinician or Home Health Caregiver</td>

          </tr>
        </tbody>
      </table>

Home Health ensures your app isn’t flooded with bulk notifications. You receive notifications only for visits that match your skills. However, you may see some visits outside your service region depending on what your scheduler selected.

You must have the Field Service mobile app installed on your device. The name of the tab where you see the broadcasted visits depends on how your Salesforce admin configures your mobile app. Contact your Salesforce admin if you need help.

1. Open the Field Service mobile app.
2. Tap a Schedule Broadcast Appointment Resource record on the Broadcasted Visits tab.
3. Tap the Schedule Broadcast Appointment record, and review the visit details.
4. Tap **Actions** and select **Accept Visit**.
5. Select a preferred date and time for the visit and select **Accept Visit**
    
    Ensure you select a date between the start and due date of the visit. You can’t accept expired or already accepted visits.

Home Health updates the visit details and assigns you as the care resource for the visit.

#### See Also

- [_Salesforce Help_: Set Up Home Visit Broadcasting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_broadcast.htm&type=5&language=en_US)