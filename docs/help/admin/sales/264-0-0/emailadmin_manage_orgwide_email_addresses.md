---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc794ff4bea1bd4683a8326a4f3d561d72c0060a53bb64924804f42c4428856
title: Set Up Organization-Wide Email Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_manage_orgwide_email_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cba638f0bc0c7018b20e474450aa91b4da939e7a70be0a03ba9d377291770f8
description: You can define and manage organization-wide email addresses for each permission set or user profile. When sending email from Salesforce, users with these permission sets or profiles can select their own address or the organization-wide address for the email From address. Replies are delivered to the selected address.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Organization-Wide Email Addresses

You can define and manage organization-wide email addresses for each permission set or user profile. When sending email from Salesforce, users with these permission sets or profiles can select their own address or the organization-wide address for the email From address. Replies are delivered to the selected address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161577e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161577e61 ">To modify organization-wide addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161577e61 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Before you start, review [Considerations for Using Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_addresses_considerations.htm&release=264.0.0&type=5 "Review these considerations before you create organization-wide addresses and assign them to Salesforce user profiles.").

1. From Setup, in the Quick Find box, enter Organization-Wide Addresses, and then select **Organization-Wide Addresses**.
2. Click **Add**.
3. Enter your organization-wide email address information.
4. Select the **Purpose**.
5. Select the profiles that can send email from this address. Or, select **Allow All Profiles to Use this From Address** to grant permission for all users, including guest and unavailable profiles, to use the selected organization-wide email address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If an organization-wide address with Allow All Profiles to Use this From Address enabled is used for another purpose, the organization-wide address settings can override feature-specific restrictions. For example, if an organization-wide address with that setting is also used for Email-to-Case, all users can select the address as a From Address, regardless of the restrictions for the Email-to-Case feature.
6. Click **Save**.
7. To select the permission sets that can send email using this address, from Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
8. Click the permission set’s name, and then select **Organization-Wide Email Address Access**.
9. Click **Edit**.
10. Add the addresses to the **Enabled Organization-Wide Email Addresses section.** Click **Save**.
    
    Back on the organization-wide email address page, you can see a list of the enabled permission sets.

To use an organization-wide address, send an email from Salesforce and select your organization-wide address from the dropdown list.

#### See Also

- [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&release=264.0.0&type=5 "To enable users to send emails on behalf of a team or department, instead of using their individual email addresses, set up an organization-wide email address. Specify which user profiles or permission sets can use each address, and select one organization-wide address as your no-reply email address. With the required permissions, both users and system-generated emails can use an organization-wide address to send email from Salesforce.")
- [Considerations for Using Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_addresses_considerations.htm&release=264.0.0&type=5 "Review these considerations before you create organization-wide addresses and assign them to Salesforce user profiles.")
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)