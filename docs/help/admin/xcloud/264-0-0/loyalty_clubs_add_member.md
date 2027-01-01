---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7785ce4f2fcfa747e5f1dc1f131e367b973d082c336a7590e0fec256f165805
title: Add a Club Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_clubs_add_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_clubs_add_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1a2905f98c765d6946e6a4913c8d1b60b2f2854ff9fe7f8a8af72c731ca33df
description: After you set up a club and activate it, you can add club members.
products:
  - Loyalty Management
release: "264"
---
# Add a Club Member

After you set up a club and activate it, you can add club members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42063e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42063e71 ">To add club members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42063e71 ">
              <p>Loyalty Management permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Loyalty Programs
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the record page of a club. click **Members**.
2. Click **Add Club Member**.
3. Enter these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d42063e121-option" id="d42063e125">Contact, Account, and Loyalty Program Membership Number</th><td style="vertical-align:top;" headers="d42063e121-desc d42063e125">A value for one of these parameters.</td></tr><tr class=""><th style="vertical-align:top;" headers="d42063e121-option" id="d42063e134">Membership Status</th><td style="vertical-align:top;" headers="d42063e121-desc d42063e134">The status of the member.</td></tr><tr class=""><th style="vertical-align:top;" headers="d42063e121-option" id="d42063e143">Enrollment Type</th><td style="vertical-align:top;" headers="d42063e121-desc d42063e143">The criteria based on which the member is enrolled.</td></tr><tr class=""><th style="vertical-align:top;" headers="d42063e121-option" id="d42063e152">Enrollment Date and End Date</th><td style="vertical-align:top;" headers="d42063e121-desc d42063e152">Members can only enroll between the start and end date time of the club membership plan. If you don't select an end date, the club membership ends on the end date of the club.</td></tr></tbody></table>
    
    ![Create a new club by entering the primary information such as name description and start and end dates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/loyalty_clubs_new_member.png)
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can use the Club Member Enrollment API to enroll members in your club from an external system such as your website. The integration user who is executing the API must be assigned the Loyalty Management and Manage Loyalty Programs permission sets.