---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d89cb6015db00a4a821c4e2ab9a6d48a47db2ed34084cb2b47da57523f6d893a
title: Expire Passwords for All Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/expiring_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.expiring_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 759f188e23b5226446673f3bfdaca4531a7bd285407303bf925f5c0de526c3f0
description: As an admin, to enforce extra security for your Salesforce orgs and Experience Cloud sites, you can expire passwords for all users. After expiring passwords, all users are prompted to reset their password the next time they log in.
products:
  - Security
release: "264"
---
# Expire Passwords for All Users

As an admin, to enforce extra security for your Salesforce orgs and Experience Cloud sites, you can expire passwords for all users. After expiring passwords, all users are prompted to reset their password the next time they log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79145e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79145e75 ">To expire all passwords:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79145e75 ">Reset User Passwords and Unlock Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note To prevent admins from expiring passwords for all users in the org, contact Salesforce Customer Support.

Before you expire passwords, review these considerations.

- Users can be prompted to complete [Device Activation](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_identity_verification.htm&release=264.0.0&type=5 "By adding extra verification to unfamiliar login attempts, device activation keeps your orgs and Experience Cloud sites secure.") to log in to Salesforce.
- The Expire all user passwords setting affects internal users, such as employees and contractors who access your Salesforce org, and external users, such as customers and partners who access Experience Cloud sites. It doesn’t affect Self-Service portal users because they aren’t direct Salesforce users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note To learn more about the difference between internal and external users, check out [this video](https://www.youtube.com/watch?v=SdPj1AMiykY).
- This setting doesn't affect users with profiles that have the Password Never Expires user permission.

To expire passwords, take these steps.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Expire All Passwords**.
2. Select **Expire all user passwords**.
3. Save the change.
    
    The next time users log in, they’re prompted to reset their password.

#### See Also

- [Reset Your Forgotten Password](https://help.salesforce.com/s/articleView?id=xcloud.retrieving_forgotten_passwords.htm&type=5&language=en_US)
- [Change Your Password](https://help.salesforce.com/s/articleView?id=xcloud.user_password.htm&type=5&language=en_US)
- [Reset Your Security Token](https://help.salesforce.com/s/articleView?id=xcloud.user_security_token.htm&type=5&language=en_US)