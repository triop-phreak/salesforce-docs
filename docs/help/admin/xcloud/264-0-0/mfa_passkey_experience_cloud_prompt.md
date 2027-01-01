---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476a0429f84131403fa0a451a13168413a373bdcfd5a1df31369f7a7ef149f1d
title: Experience Cloud Passkey Prompts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_passkey_experience_cloud_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_experience_cloud_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1877b1b936bb0338ec3056e079430df2b96c23b96cbc7beb231a91ea3a967379
description: When an internal user accesses an Experience Cloud site, multi-factor authentication (MFA) is always required. Salesforce doesn't require MFA for external users to access Experience Cloud sites, but you can choose to enable it. Both internal and external users can see prompts to set up a passkey when they log in to an Experience Cloud site, but the prompts are slightly different.
products:
  - Security
release: "264"
---
# Experience Cloud Passkey Prompts

When an internal user accesses an Experience Cloud site, multi-factor authentication (MFA) is always required. Salesforce doesn't require MFA for external users to access Experience Cloud sites, but you can choose to enable it. Both internal and external users can see prompts to set up a passkey when they log in to an Experience Cloud site, but the prompts are slightly different.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94223e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94223e68 ">To view user licenses:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94223e68 ">View Setup and Configuration</td>

        </tr>
      </tbody>
    </table>

## Internal Users

Internal users access your Salesforce org directly, but can also access Experience Cloud sites. Internal users have one of these licenses.

- [Standard Salesforce licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&language=en_US)
- [Chatter Only (Chatter Plus)](https://help.salesforce.com/s/articleView?id=platform.users_license_types_chatter.htm&language=en_US)

If an internal user logs in to an Experience Cloud site, Salesforce requires MFA. If the user doesn't have a registered MFA method, they see a prompt to create a passkey.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Salesforce requires users with privileged permissions to use a passkey for phishing-resistant MFA. Non-privileged users can choose to either set up a passkey or register another verification method. See [Recognize Passkey Creation Prompt Behavior](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkeys_prompts_understand.htm&language=en_US).

![Create a Passkey page for internal users who log in via Experience Cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/troubleshooting_passkey_prompt_admins.png)

## External Users

External users, such as customers and partners, access Salesforce only via Experience Cloud sites. They don't access your Salesforce org directly. External users have one of these licenses.

- [Experience Cloud licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&language=en_US)
- [Chatter External](https://help.salesforce.com/s/articleView?id=platform.users_license_types_chatter.htm&language=en_US)
- [Chatter Free](https://help.salesforce.com/s/articleView?id=platform.users_license_types_chatter.htm&language=en_US)

While Salesforce doesn't require MFA for external users, you can choose to require MFA by assigning the “Multi-Factor Authentication for User Interface Logins" user permission. If an external user has this permission, they can see a prompt to register a passkey. If they don't want to register a passkey, they can click **Choose Another Verification Method**.

![Register a Passkey page for Experience Cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/register_passkey_experience_cloud.png)

Currently, external Experience Cloud can't disconnect passkeys from their user account by themselves. To disconnect an external user's passkey, use the [`UserManagement.deregisterVerificationMethod(userId, method)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_UserManagement.htm) Apex method. This method disconnects only one passkey at a time. For example, if a user has 3 passkeys, this method disconnects only one passkey. To disconnect the rest, use the same method until all passkeys are disconnected.

## Identify a User's License Type

To identify whether a user is internal or external, review the user’s license.

1. From Setup, in the Quick Find box, find and select **Users**.
2. Click the user’s name, and then review the user’s license.

#### See Also

- [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5 "When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.")