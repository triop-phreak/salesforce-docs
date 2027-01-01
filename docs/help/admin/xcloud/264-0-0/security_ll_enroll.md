---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb5374ffe1d6788e80e8f255fa7d0175cca60ae679db30d5132be68482a71b18
title: Enroll in Lightning Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_ll_enroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eed32eb2e6f823f51a06ef193b43435c5dd44e54e596d60cadc5b8f28c31a24
description: Enroll in Lightning Login so that you can enjoy the enhanced speed, convenience, and security of password-free logins.
products:
  - Security
release: "264"
---
# Enroll in Lightning Login

Enroll in Lightning Login so that you can enjoy the enhanced speed, convenience, and security of password-free logins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Group</strong>, <strong>Performance</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117209e86">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117209e86 ">To enroll in Lightning Login:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117209e86 ">Lightning Login User</td>

          </tr>
        </tbody>
      </table>

If a Salesforce admin made you eligible to enroll in Lightning Login, enroll yourself. An admin can’t enroll for you.

1. Have your mobile device in hand so that you’re ready to approve the enrollment notification.
    
    Lightning Login requires Salesforce Authenticator (version 2 or later), the multi-factor authentication mobile app that’s available as a free download for iOS and Android devices. If you aren’t already using Salesforce Authenticator, enrollment includes a few extra steps. You’re guided through downloading and installing Salesforce Authenticator, connecting it to your Salesforce account, and setting up a second factor of authentication (fingerprint or PIN).
2. From your personal settings, enter Advanced User Details in the Quick Find box, then select **Advanced User Details**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.
3. Click **Enroll** next to the Lightning Login field.
    
    If you don’t see this option, your admin hasn’t made you eligible to enroll.
4. At the prompt, check the Salesforce Authenticator notification on your mobile device and approve the request.
5. At the prompt, provide your fingerprint or PIN on the mobile device.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note When multi-factor authentication (MFA) is enabled for your org, you could be asked to log in one more time before being able to use Lightning Login. After providing your username and password, you see an **Allow Lightning Login next time** checkbox. Make sure that the checkbox is selected before you approve the login. For security reasons, if you are using a public computer, don’t select this checkbox or allow the device to use Lightning Login.

Now you’re ready to use the Lightning Login method.

- Click—On the Salesforce login page, look for the lightning bolt next to your Lightning Login–enabled username, and click your username. If the login page asks for both username and password, you can enter your username, skip the password field, and click **Log In**.
- Tap—On your mobile device, tap the notification from the Salesforce Authenticator app.
- Touch—Verify your identity with your fingerprint or PIN. Presto! You’re logged in.

While enrolled, if you’re ever without your mobile device, you can still log in with your username and password. If you disconnect Salesforce Authenticator from your Salesforce account, Lightning Login isn’t allowed until you connect Salesforce Authenticator again.

You can cancel your enrollment at any time, and so can an admin.