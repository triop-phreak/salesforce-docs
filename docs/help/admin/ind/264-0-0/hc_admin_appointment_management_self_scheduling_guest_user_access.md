---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 264e018596ce6ac842f83ffc6adc1c55da4a5876c66c19a0c263060058a17c8c
title: Give Guest Users Access to Self-Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_guest_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5f9760be9c06715c45921cb7e08b80b45fae65e8d0655328e92dd574b170ccf
description: Give guest users who schedule their own appointments access to required objects and the self-scheduling Experience Cloud site.
products:
  - Health
release: "264"
---
# Give Guest Users Access to Self-Scheduling

Give guest users who schedule their own appointments access to required objects and the self-scheduling Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note When guest users book appointments on the self-scheduling Experience Cloud site, the available time slots search uses the billing address latitudes and longitudes. To enable the search, make sure that you activate the Geocodes for Account Billing Address data integration rule.

- **[Give Guest Users Access to Omnistudio Objects for Self-Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_omnistudio.htm&release=264.0.0&type=5)**  
    Create a custom permission set that gives guest users read-only access to Omnistudio objects. Assign the permission set to guest users and create sharing rules for guest users.
- **[Assign Permissions to the Self-Scheduling Guest User Profile for Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_profile_site.htm&release=264.0.0&type=5)**  
    In the guest user profile for your Experience Cloud site, set up the user and object permissions required to schedule appointments.
- **[Create and Assign a Permission Set for Self-Scheduling Guest Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_user_permset.htm&release=264.0.0&type=5)**  
    Give guest users additional system and object permissions required for scheduling appointments with Intelligent Appointment Management.
- **[Activate Your Self-Scheduling Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_activate_site.htm&release=264.0.0&type=5)**  
    Verify site members and select welcome email settings. Then activate your site.