---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5252acf04aa78398be24e4cb2b63e859ffd90c8995e8dfeac49add8519b1918
title: Invite Users to Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_invite.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_invite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73aede860885a10a71091f529e2e8eb27389c5e55877f412e74852cde45fa326
description: If your organization isn’t using SSO, you can invite reps to see tier commissions in Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Invite Users to Salesforce Spiff

If your organization isn’t using SSO, you can invite reps to see tier commissions in Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24919e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24919e78 ">To invite a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24919e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Users: Invite</p>
            </td>

          </tr>
        </tbody>
      </table>

Users don’t need to be invited through this process if your organization uses SSO. Access to Salesforce Spiff is controlled through the SSO provider.

1. From the Admin menu, select **Users**.
2. Select one or more users you want to invite. Alternatively, click and drag to select a group of users.
3. Click the Send Invite icon to dispatch invitations to the selected users.
    
    ![Invite admins to Spiff.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_users_invite.png)
    
    The invited users receive an email with a link to create a password. This link is valid only for the first login and can’t be used for subsequent logins or password resets. Users have 30 days to activate their account by setting up their password.

#### See Also

- [Set Up Single Sign-On for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_sso.htm&release=264.0.0&type=5 "Support a more efficient experience for users who log in to Salesforce Spiff by setting up SAML single sign-on (SSO) with an identity provider, including Google, Okta, and Microsoft Azure Active Directory. Configure settings in your identity provider and in Spiff.")