---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50c89dff88bb71457f7ad602c18a70d45d5b6c1ae73089201a88028da00fc4e6
title: View and Assign Permission Set Groups in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_view_and_assign_permission_set_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4c4f592293fdb250f12ba1f6582bb25f462cfeb1a9ec02f816fe7d77cefa2fb
description: Use permission set groups to assign users the permission sets they require based on their persona or job function.
products:
  - Public Sector
release: "264"
---
# View and Assign Permission Set Groups in Public Sector

Use permission set groups to assign users the permission sets they require based on their persona or job function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To view permission set groups:</td><td class="slds-cell-wrap" style="vertical-align:top;">View Setup and configuration</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To edit permission set groups:</td><td class="slds-cell-wrap" style="vertical-align:top;">Manage Profiles and Permission Sets</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To assign permission sets:</td><td class="slds-cell-wrap" style="vertical-align:top;">Assign Permission Sets</td></tr></tbody></table>

Permission set groups bundle permission sets that give users access to data, automation, and workflows in Public Sector based on their roles and interactions with your agency. To simplify permission management and to give users only the permissions they require, assign permission set groups instead of permission sets.

Use permission set groups to:

- Consistently assign the correct permission sets to all users who have a common persona or job role.
- Reliably audit user access by tracking the permission set group assigned to a user and reviewing the permissions included in the group.
- Easily update user access by modifying the permissions included in a permission set group.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important To prevent permission set group calculation failures, verify these requirements before assigning a permission set group to users.

- User and permission set licenses: Ensure users have the required licenses for all permissions in the group.
- Org preferences and settings: Enable the required org preferences or settings for any gated features in the group.

Public Sector includes these permission set groups.

 
| Permission Set Group | User Persona |
| --- | --- |
| Talent\_Recruitment\_Management\_Specialist | A recruiter or HR specialist |
| Talent\_Recruitment\_Management\_Hiring\_Manager | A hiring manager |
| Talent\_Recruitment\_Management\_Employee | An interviewer or employee applying to internal job openings |
| Talent\_Recruitment\_Management\_Applicant | A job seeker who applies for a position |
| Licensing\_Permitting\_Officer | A compliance officer for licensing and permitting management |
| Licensing\_Permitting\_Constituent | A constituent who applies for a trade or business licenses and permits |
| Grantmaking\_Manager | A grant maker who creates and manages funding opportunities and grant submissions |
| Grantmaking\_Applicant | A grant seeker who finds, applies for, and reports back on funding opportunities and budgets |
| Benefit\_Management\_Caseworker | A caseworker who reviews benefit applications, determines eligibility, and assigns benefits |
| Benefit\_Management\_Constituent | A constituent who applies for benefits |
| Investigative\_Case\_Management\_Officer | An investigator or complaint intake officer |
| Investigative\_Case\_Management\_Constituent | A constituent who files complaints, submits evidence, and participates in case proceedings |
| Social\_Program\_Management\_Caseworker | A caseworker who manages programs, referrals, complaints, and care plans for social care |
| Social\_Program\_Management\_Constituent | A constituent who files complaints, referrals, and receives social care benefits |
| Social\_Program\_Management\_Provider | A provider user who manages referrals and offers services to constituents |
| Employee\_Experience\_User | An employee who accesses data and features on an employee experience site |
| Public\_Sector\_Solutions\_Admin | An admin who configures and manages Public Sector features |

The Salesforce Platform, which underlies Public Sector, or the add-ons that you purchase may provide additional permission set groups. If you have questions about the permission set groups in your org, contact your Salesforce account executive.

- To see the permission set groups in your org, from Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
- Select a permission set group to learn about the permission sets included and the permissions that users get when you assign them the permission set group. See [Permission Set Groups and Combined Permissions View](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_combo_perms.htm&language=en_US).
- In a permission set group, [turn off the permissions](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&language=en_US) that your users don’t require.
- [Give users the required permissions by using permission set groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&language=en_US).

If a permission set group is in a Failed status, an org preference required by one of its permission sets might not be enabled in your org. Each permission set in a permission set group is visible only when its corresponding feature is enabled.

These permission set groups have known dependencies. Enable the listed feature in Setup, and then recalculate the permission set group.

 
| Permission Set Group | Feature to Enable |
| --- | --- |
| Public\_Sector\_Solutions\_Admin | Care Plans |
| Talent\_Recruitment\_Management\_Applicant | Talent Recruitment Management |
| Talent\_Recruitment\_Management\_Employee | Talent Recruitment Management |
| Talent\_Recruitment\_Management\_Specialist | Talent Recruitment Management |

If the permission set group still fails after you enable the required feature, contact your Salesforce admin or Salesforce Customer Support.