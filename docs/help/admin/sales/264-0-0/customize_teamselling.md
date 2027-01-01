---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fd7173a2bc7ea137d7ab3007b2b6e70d4ecebc0b100c06a38d7f2c573c72f3a
title: Considerations for Customizing Opportunity Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_teamselling.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_teamselling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39a9bc8da1a59c2a8522af832f2e7f6ab1719a35ced45ee56181eb84fff59951
description: If you customize opportunity teams, review considerations related to custom fields, team member information, and validation rule and Apex trigger support.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Customizing Opportunity Teams

If you customize opportunity teams, review considerations related to custom fields, team member information, and validation rule and Apex trigger support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Custom Fields and Picklists

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Maximum Custom Fields</td><td class="slds-cell-wrap" style="vertical-align:top;">You can create up to 50 custom fields for an opportunity team.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Field Visibility</td><td class="slds-cell-wrap" style="vertical-align:top;">When editing team members, users see custom fields, even if you don't add the fields to the Add Opportunity Team Members multiline page layout.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Deleting Custom Fields</td><td class="slds-cell-wrap" style="vertical-align:top;">If you delete a custom field, filters based on the custom field are also deleted. The results of assignment or escalation rules that rely on the custom field's data can change.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Default Values in Custom Fields</td><td class="slds-cell-wrap" style="vertical-align:top;">If you include a default value for a custom field, the field appears blank to Lightning Experience users while they're adding opportunity team members. If users don't enter a value, the default value appears on the record after they save.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Picklists</td><td class="slds-cell-wrap" style="vertical-align:top;">Mass Reassign Opportunity Teams doesn't support custom picklists.</td></tr></tbody></table>

## Team Member Information Display

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:30%"> <col style="width:70%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Displaying Team Member Information on a Parent Page</td><td class="slds-cell-wrap" style="vertical-align:top;">To display opportunity team member information on a parent page, link the team member and the parent. For example, to display team member information on the related account detail page, add a custom lookup field to the multiline editor. Label it <kbd>Account to the Opportunity Team</kbd>. Then set this field to the parent account for each opportunity team member.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookups to Team Members Not Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">You can't create a lookup from an object, such as an account, to an opportunity team member.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sorting in Related List</td><td class="slds-cell-wrap" style="vertical-align:top;">You can customize the sort order of the related list in the Opportunity Team Member page layout. However, if a user sorts the related list by a different column, the list keeps that sort order even after the page is refreshed.</td></tr></tbody></table>

## Validation Rule, Flow, and Apex Trigger Support

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lightning Experience Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Validation rules, flows, and Apex triggers are applied when Lightning Experience users add their default team to an opportunity using the Add action on the related list. However, they're not applied when Lightning Experience users select the personal settings option to add their default team to opportunities automatically.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Classic Support</td><td class="slds-cell-wrap" style="vertical-align:top;">Validation rules, flows, and Apex triggers aren't applied when Salesforce Classic users add default opportunity teams via any method.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Ownership Change</td><td class="slds-cell-wrap" style="vertical-align:top;">When an opportunity team member is removed during an opportunity ownership change, Apex triggers are bypassed.</td></tr></tbody></table>

#### See Also

- [Customize Opportunity Team Roles](https://help.salesforce.com/s/articleView?id=sales.teamselling_customize_roles.htm&release=264.0.0&type=5 "Every opportunity team member has a role in the opportunity. To track the roles that team members fill in your company, such as account manager or sales rep, customize opportunity team roles.")
- [Maintain Your Users’ Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.opportunity_team_members_adding.htm&release=264.0.0&type=5 "Add, remove, or replace multiple opportunity team members at a time. Update member roles and access.")