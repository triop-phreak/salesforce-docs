---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9b10e8c82cbad192426af707e98e8b755d14b9a21dcaf29bfac1d396a148c6f
title: Customer Invitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_external_enabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_external_enabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4309358a429825845b8e5ca45eb4ffaa19ccf0d6d34d1645e6c580ed077855d8
description: Let users invite customers to the private groups that they own or manage. Customers are users outside your company's email domains. They have limited Chatter access and can see only the groups that they're invited to. They can interact only with members of those groups.
products:
  - Experiences
release: "264"
---
# Customer Invitations

Let users invite customers to the private groups that they own or manage. Customers are users outside your company's email domains. They have limited Chatter access and can see only the groups that they're invited to. They can interact only with members of those groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>,
              <strong>Developer</strong>, and <strong>Database.com</strong> Editions
            </p>
            <p style="margin-bottom:0;">Salesforce CRM, Approvals,
              Chatter email notifications, Chatter Invitations, and customer invitations aren’t
              available in <strong>Database.com</strong>.</p>
          </td>

        </tr>
      </tbody>
    </table>

Customer invitations don’t support My Domain URLs or domains created with single sign-on or IP restrictions. To enable customer invitations with these features in place, we recommend one of these approaches:

- Customize the single sign-on page for your organization with an extra link redirecting users to https://MyDomainName.my.salesforce.com/.
- Enable single sign-on for your customers.

When Chatter is enabled in your org, customer invitations are enabled by default. To disable customer invitations, go to Setup and enter Chatter in the Quick Find box. Select **Chatter Settings** and deselect **Allow Customer Invitations** in the Chatter Settings section. Disabling customer invitations doesn’t delete existing customers or groups that allow customers.

#### See Also

- [Coworker Invitations](https://help.salesforce.com/s/articleView?id=experience.collab_admin_coworker_invitations.htm&release=264.0.0&type=5 "Salesforce users can invite coworkers without Salesforce licenses to Chatter. Invited users can access Chatter people, profiles, groups, and files, but users without a Salesforce license can’t see record data.")