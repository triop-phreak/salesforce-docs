---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a887675841b5af0e06ea62cfb69f3e37611324404ee36818da4f509616894fa
title: Restrict User Email Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_email_domain_restrict.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_email_domain_restrict.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d61591b01dfcb32a7db39b8198fa832d1383a6bd726eed44f7c40d9b02b90fd6
description: You can define an allowlist to restrict the email domains allowed in a user’s Email field.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restrict User Email Domains

You can define an allowlist to restrict the email domains allowed in a user’s Email field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9399e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9399e66 ">To restrict user email domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9399e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Allowed Email Domains, and then select **Allowed Email Domains**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If you don’t see this page, enable the allowlist. For more information, see Enable the Email Domain Allowlist.
2. Click **New Allowed Email Domain**.
3. Enter a Domain.
    
    You can enter a top-level domain, such as sampledoc.org, or a subdomain, such as emea.sampledoc.org.
4. Click **Save**.

You can repeat the steps to add more email domains to the allowlist.

After you've added one or more email domains, the Email field for each new user must match an allowed domain.

The Email field for existing users doesn’t have to comply with the allowlist. However, if you edit an existing user, update the Email field to match an allowed email domain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note The email domain allowlist doesn't apply to users external to your org, such as portal, Experience Cloud site, or Chatter External users.

#### See Also

- [Enable the Email Domain Allowlist](https://help.salesforce.com/s/articleView?id=platform.users_enable_email_domain_allowlist.htm&release=264.0.0&type=5 "Enable the Email Domain Allowlist Setup page, where you can restrict the email domains allowed in a user’s Email field.")
- [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&release=264.0.0&type=5 "Depending on the size of your organization or your new hire onboarding process, you may choose to add users one at a time. The maximum number of users you can add is determined by your Salesforce edition.")
- [Add Multiple Users](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&release=264.0.0&type=5 "You can quickly add up to 10 users at a time to your organization. Your Salesforce edition determines the maximum number of users that you can add.")
- [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&release=264.0.0&type=5 "To change a user's details—such as username, profile, role, or contact information—edit the user account.")