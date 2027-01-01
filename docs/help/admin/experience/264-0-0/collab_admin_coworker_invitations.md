---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647e94213a2aeac9bdb133bcba794a73c1f30d22eb6d29662971d7d1580c56e9
title: Coworker Invitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_coworker_invitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_coworker_invitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a792c7c645fa0be9bced57aa939753b89545511aecf5948df8725fd68c34da
description: Salesforce users can invite coworkers without Salesforce licenses to Chatter. Invited users can access Chatter people, profiles, groups, and files, but users without a Salesforce license can’t see record data.
products:
  - Experiences
release: "264"
---
# Coworker Invitations

Salesforce users can invite coworkers without Salesforce licenses to Chatter. Invited users can access Chatter people, profiles, groups, and files, but users without a Salesforce license can’t see record data.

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

To enable coworker invitations, select Allow Coworker Invitations in **Salesforce Setup** | **Chatter Settings.**. The email domain of the first Salesforce user who is added to the organization is used as the company domain in the Company Email Domains field. Coworker invitations aren't enabled if the first Salesforce user's domain is a free public email provider such as yahoo.com or gmail.com.

In the Company Email Domains field, enter the domains that are used in your company’s email addresses. You can enter up to 200 domains. Avoid public email domains such as hotmail.com, yahoo.com, or gmail.com. If invited, anyone with an email address in these domains can join and see user profiles, feeds, and Chatter groups.

When you turn off this feature, users can't accept outstanding invitations. Similarly, if you remove an email domain, users can't accept outstanding invitations from that domain.

#### See Also

- [Customer Invitations](https://help.salesforce.com/s/articleView?id=experience.collab_external_enabling.htm&release=264.0.0&type=5 "Let users invite customers to the private groups that they own or manage. Customers are users outside your company's email domains. They have limited Chatter access and can see only the groups that they're invited to. They can interact only with members of those groups.")