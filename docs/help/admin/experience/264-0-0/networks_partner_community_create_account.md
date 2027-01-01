---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f3e506cd40ef865f01c0655ef1e0c272788ef3bef73ed4fb230ffa6bdfe32ca
title: Create Partner Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_partner_community_create_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_partner_community_create_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33127e9b27bc0d405f9126d55b9e4770c2e5f41344b6a504e0c038c01ba22c2d
description: Add each company with which you partner to Salesforce as a business account. We recommend that channel managers create partner accounts so they can view all partner data.
products:
  - Experiences
release: "264"
---
# Create Partner Accounts

Add each company with which you partner to Salesforce as a business account. We recommend that channel managers create partner accounts so they can view all partner data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8546e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">To view accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">Read on accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">To create accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">Create on accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">To create a partner account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e70 ">Manage External Users</td>

          </tr>
        </tbody>
      </table>

Partner accounts are Salesforce accounts that a channel manager uses to manage partner organizations, partner users, and activities when using a partner site or partner portal. A channel manager who owns a partner account can access all the data associated with the partner account and the associated partner users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The partner user role is a subordinate of the account owner's role. All data for the partner user role rolls up to the partner account owner's role. Keep in mind that if you disable a partner user, their partner user role becomes obsolete and their data no longer rolls up to the partner account role.

1. Create a business account.
2. Click **Manage External Account**, and then click **Enable as Partner**.
    
    The **Enable as Partner** and **Disable Partner Account** actions aren’t available in the Salesforce mobile app.
3. In the confirmation dialog, select **Yes, I want to enable this account as a Partner Account**.
4. Click **Confirm**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note
    
    - If your organization has person accounts, they cannot be used as partner accounts. Only business accounts can be used as partner accounts.
    - Partner accounts can’t be deleted, but they can be [disabled](https://help.salesforce.com/s/articleView?id=experience.networks_partner_community_disable_accounts.htm&release=264.0.0&type=5 "You can't delete partner accounts, but you can disable them. Disabling a partner account disables partner users associated with the account. We recommend disabling a partner account only if the account was accidentally enabled for site access.").
    - To enable a partner in Lightning Experience, add the **Enable Partner User** button to the **Salesforce Mobile and Lightning Experience Actions** section on the Account and Contact page layouts.

After you create a partner account, you can add users to the account as contact records and then convert them to partner users. Partner users are Salesforce users with access to CRM objects, such as opportunities, leads, and campaigns. Partner users can access and modify the Salesforce data you share with them by logging in to a site. They can be added to account or opportunity teams.

#### See Also

- [Add Teams to Your Accounts](https://help.salesforce.com/s/articleView?id=sales.accountteam_add.htm&type=5&language=en_US)