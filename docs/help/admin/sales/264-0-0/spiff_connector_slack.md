---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9439f87371d2b14d5ef09184b3bb76e0bb802fa08d3b36bc363c9179c444be90
title: Integrate Slack with Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99e1e729dfab4f07f7fd1c7416fcac92df524689496a3922ea57969b7583db0c
description: To let Salesforce Spiff users receive notifications for comments and approvals in their flow of work, set up an integration with Slack.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Integrate Slack with Salesforce Spiff

To let Salesforce Spiff users receive notifications for comments and approvals in their flow of work, set up an integration with Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56163e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56163e77 ">To integrate Slack with Spiff:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56163e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Connectors: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Admin menu, select **Connectors**.
2. On the Slack card, click **Add Connector**.
    
    This action starts an authorization flow that adds the Spiff app to your Slack workspace.
    
    If adding apps is restricted by your Slack workspace admin, a request is submitted to the admin.
3. To complete the integration, click **Allow**.

If you see a banner message that says that the app is not approved by Slack, there's no action to take. The integration still works successfully.

After you set up the Slack integration, users can manage their notification settings individually.

#### See Also

- [Notifications in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_notifications.htm&release=264.0.0&type=5 "Collaboration and transparency are essential for every successful sales team. Salesforce Spiff supports in-app, email, and Slack notifications for comments and approvals.")