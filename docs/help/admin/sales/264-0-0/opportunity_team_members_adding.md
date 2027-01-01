---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9406c715b3270036cd0e879735a77bd390d3781c3dff76c07a6f6afab834c92d
title: Maintain Your Users’ Opportunity Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opportunity_team_members_adding.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opportunity_team_members_adding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa96717bf53b500dba02675e6dec18a7de47c7444f93c2c65bcbd8916d5e0c24
description: Add, remove, or replace multiple opportunity team members at a time. Update member roles and access.
products:
  - Sales Cloud
release: "264"
---
# Maintain Your Users’ Opportunity Teams

Add, remove, or replace multiple opportunity team members at a time. Update member roles and access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50175e56">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50175e56 ">To update multiple opportunity team members, roles, and access in
              one operation:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50175e56 ">Use Team Reassignment Wizards</td>
          </tr>
        </tbody>
      </table>

If a team member you want to remove has a split greater than 0%, first reassign the split.

1. In Setup, use the Quick Find box to find **Mass Reassign Opportunity Teams**.
2. Specify your changes by following the steps.
    
    1. Select the appropriate account access for new or changed team members. Then complete any custom fields included in the opportunity team page layout.
    2. To remove an opportunity’s owner from splits calculations, assign a split of 0%, or transfer the opportunity to another user.
    
    Suppose that you remove a team member assigned to a revenue split or other opportunity split that must total 100%. The member’s percentage is transferred to the opportunity owner.
3. Review the number of changed records, and then click **Done**.

#### See Also

- [Add Teams to Your Opportunities](https://help.salesforce.com/s/articleView?id=sales.salesteam_add.htm&release=264.0.0&type=5 "If your Salesforce admin has enabled opportunity teams, the Opportunity Team related list appears on each opportunity. You can add, edit, or remove team members.")