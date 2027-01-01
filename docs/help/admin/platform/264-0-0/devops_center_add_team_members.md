---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 769830307c9536ecb0171aa8f56c72846b26baa2b89dc348f6ecedfef0a5e9f1
title: Add Team Members as Users in the Lifecycle Center Hub Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_add_team_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_add_team_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e50396b793c5f61ee975846a3b0552ca5b237b45b98ff58d820b2e3cdd9fb191
description: Add any team members who need access to Lifecycle Center Hub org. For each team member, specify the appropriate license and profile based on their role.
products:
  - Salesforce Platform
release: "264"
---
# Add Team Members as Users in the Lifecycle Center Hub Org

Add any team members who need access to Lifecycle Center Hub org. For each team member, specify the appropriate license and profile based on their role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9378e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9378e92 ">To add team members to the Lifecycle Center Hub org:&nbsp; </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9378e92 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Assign these minimum required licenses and profiles to team members based on their roles in Lifecycle Center.

  
| Role | License | Profile |
| --- | --- | --- |
| Lifecycle Center Admin, Lifecycle Center Deployment Manager (anyone who manages and adds environments to Lifecycle Center) | Salesforce | Standard User |
| Team Members | Salesforce | Standard User |

1. Log in to the Lifecycle Center Hub org.
2. From Setup, in the Quick Find box, enter Users, and then select **Users**.
3. Click **New User** or **Add Multiple Users**.
4. Select the appropriate license type and profile based on the user’s role.
5. Select **Generate passwords and notify user via email**.
6. Save your changes.

The team members receive an invitation. We recommend asking them to wait for your confirmation before logging in. Their access to Lifecycle Center is limited until you complete the setup.