---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24c8b60fee3a1d3aed33b787fa524a6f3c8a9e0e6ac9e9fc57cafa0ee07c5897
title: Considerations for Grantmaking Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_considerations_for_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_considerations_for_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca4e6779fd0e97c61a6a50e67af86b647d5f5d5138d6207d02e9e74b67fdfae
description: Learn about Grantmaking details, such as the API name for the budget component and budget states, to use when configuring Flow Builder or Omnistudio automation.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Considerations for Grantmaking Automation

Learn about Grantmaking details, such as the API name for the budget component and budget states, to use when configuring Flow Builder or Omnistudio automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Use runtime\_industries\_budget:budget as the fully qualified name for the Budget Lightning Web Component when setting up Omnistudio automation. You can use the Budget component in an Omnistudio Flexcard.

Use these component states to select the appearance of the Budget component for different phases of the grant application or awarding process.

  
| Component State | When to Use | Additional Information |
| --- | --- | --- |
| budgetPlanning | When you want to make Planned Amount and Reason editable. | Control whether the Submit button shows for the planning state with the hideSubmit setting. |
| actualsReporting | When you want Planned Amount read-only and allow the user to edit the Actual Amount. | The Reason field and Submit button are hidden. |

We recommend setting up automation for Experience Cloud users to submit their report of actual budget spent and whether the submitted actual amounts can be edited for that budget period. Build this automation based on the state of the Submitted checkbox on Budget Period.