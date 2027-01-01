---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c435aa61c0cf9893eb6efe8f0dddb8509b1f7a0aaa165e200dbefd58623641e6
title: Set Up Approvals for External Users in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_approvals_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_approvals_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e8e9b225235f2de199d7b8caaa9fa49ecb0bfefe992d87f83da6154ebc17d81
description: An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including who to request approval from and what to do at each point of the process. Customer Community Plus and Partner users in your Experience Cloud site can be assigned as approvers on records or added directly to queues. They can see and take action through the My Approvals and Approval History related lists on the record. Approvals can also be triggered directly from the site’s feed.
products:
  - Experiences
release: "264"
---
# Set Up Approvals for External Users in Your Experience Cloud Site

An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including who to request approval from and what to do at each point of the process. Customer Community Plus and Partner users in your Experience Cloud site can be assigned as approvers on records or added directly to queues. They can see and take action through the My Approvals and Approval History related lists on the record. Approvals can also be triggered directly from the site’s feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32716e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32716e68 ">To create, edit, delete, or clone approval processes:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32716e68 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32716e68 ">To create or change queues:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32716e68 ">
            <p>Customize Application </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Public List Views</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Users with high-volume licenses, such as High Volume Customer Portal and Authenticated Website, can’t approve records.
- External users with legacy portal licenses can approve records in the Experience Cloud site, but not in legacy portals created before 2013.
- Email draft approval processes aren’t supported in Experience Cloud sites.

When setting up approvals or queues, use the lookup fields to find customer and partner users.

For example, when setting up an approval, if you want to automatically assign a customer user as an approver use the lookup list to find and specify the user.

![Approval user lookup field for external users.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_approvals_csp_lookup.png)

If you set up email notifications for your approval workflows, emails are sent based on-site membership. If the user is a member of multiple active sites, the email comes from the oldest active one. Any links included in the email point users directly to the approval within the site.

In the Salesforce mobile app, users can see and act from the Approval History related list, but they can’t submit requests for approval. To submit requests for approvals, the user must do so from the full Salesforce site.

#### See Also

- [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&type=5&language=en_US)
- [Approval Limits](https://help.salesforce.com/s/articleView?id=platform.approvals_limits.htm&type=5&language=en_US)
- [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US)