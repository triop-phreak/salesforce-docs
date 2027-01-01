---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed872b3337a26aa65c794a8d4a2c3de400df71bec392a7d5804614a9cacc3bbc
title: Download a User Access Export in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_user_access_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_user_access_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc36985191b5fa4137de4446dc21db11b0a06c06d6ef3066089bd0195cc9e93b
description: Review Salesforce Spiff user access and the date that access ended. The CSV file lists each user's role, Access Revoked Date, and Last Role Change Date.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Download a User Access Export in Salesforce Spiff

Review Salesforce Spiff user access and the date that access ended. The CSV file lists each user's role, Access Revoked Date, and Last Role Change Date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98310e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98310e76 ">To download the user access export:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98310e76 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">User Management: View</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Admin menu, select **Users**.
2. To include archived users, filter the Users table by **User status**, and then select **Archived**.
    
    The Users table shows archived users.
3. Download the CSV file of users.
    
    The file includes **Access Revoked Date** and **Last Role Change Date**. **Access Revoked Date** is the date the user lost access to Salesforce Spiff. When a user has a deactivated date and a soft-deleted date, **Access Revoked Date** is the earlier of the two dates. **Last Role Change Date** is the most recent date that the user's role changed. The Users table shows each date in its own column.