---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c41348a443f1182b532c7a2e150b4e7f09bf632f1b529e98d34d97b75ef3e6ad
title: Set Expired Certificate Notification Permission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_set_expired_certificate_notification_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_set_expired_certificate_notification_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee96fc0a7816c59b7ed14cb7fa37e0cbd61fa8ebd18334336bd2a2ccdfa8a8bc
description: Limit who's notified about expiring certificates by assigning the Receive Certificate Expiration Notifications permission. When you assign this permission to at least one admin, users with the System Administrator profile or the Modify All Data permission receive emails about an expiring certificate only the day before it expires and the day of expiry. Admins with the permission receive emails at 60, 30, and 10 days before a certificate expires. If you don’t assign this permission to anyone, all users with either the System Administrator profile or the Modify All Data system permission continue to receive all certificate expiration emails.
products:
  - Security
release: "264"
---
# Set Expired Certificate Notification Permission

Limit who's notified about expiring certificates by assigning the Receive Certificate Expiration Notifications permission. When you assign this permission to at least one admin, users with the System Administrator profile or the Modify All Data permission receive emails about an expiring certificate only the day before it expires and the day of expiry. Admins with the permission receive emails at 60, 30, and 10 days before a certificate expires. If you don’t assign this permission to anyone, all users with either the System Administrator profile or the Modify All Data system permission continue to receive all certificate expiration emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105716e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105716e35 ">To create permission sets</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105716e35 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105716e35 ">To assign permission sets</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105716e35 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

Assign the Receive Certificate Expiration Notifications permission to only those admins who manage certificates.

If you choose to not assign the Receive Certificate Expiration Notifications permission to any admin, every admin in your org continues to receive all email notifications about expiring certificates.

1. Add the system permission **Receive Certificate Expiration Notifications** to a new permission set.
2. Assign the new permission set to specific users. We recommend assigning the permission only to admins whose duties include maintaining certificates.
    
    After you make the assignments, only the assigned users are notified of certificates expiring until the day before expiry. To prevent disruptions caused by expired certificates, we widen the notification broadcast to all admins for 48 hours starting the day before a certificate expires. Notifications for the expired certificates cease the day after expiry.

Periodically review who is notified of expiring certificates and update as necessary.

#### See Also

- [_Knowledge Article_: Error 'You have one or more certificates in your Salesforce org that will expire soon'](https://help.salesforce.com/s/articleView?id=000385781&type=1&language=en_US)