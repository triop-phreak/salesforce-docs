---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2076a9b58801b273effcec017bc570d4151be312f06bade1e0efeeac16554a98
title: Considerations for Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_amt_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_amt_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01c50daff6fb0ffdc5e14b1c0ab2aab42a3e6a8777d0e8fdd2eb84ed25dd7e49
description: Review the following considerations before setting up and using Account Manager Targets in Manufacturing Cloud.
products:
  - Manufacturing
release: "264"
---
# Considerations for Account Manager Targets

Review the following considerations before setting up and using Account Manager Targets in Manufacturing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Account manager targets are only supported for standard fiscal year and not for custom fiscal year.
- If you change the team member hierarchy type, all existing targets are made read-only.
- If you change the distribution frequency, the new frequency will only apply to the targets created after the change.
- Account managers must have Modify All Records permission on the Account Manager Target object to change ownership of account manager targets.
- Account managers can choose to remove the default price book and select another one.
- When distributing an account manager target by product, if the number of products selected is less than 15, the product distribution details are saved immediately. If the number of products selected is greater than 15, a background job is run to save the product distribution details.
- When you open an account manager target record, refresh the page to view the field appropriate for the target’s measure. If the measure is of currency type, Target Currency Value is displayed. If the measure is of non-currency type, Target Value is displayed.
- The maximum limit defined for the Account Manager Periodic Target Distribution object is 10 million.
- When **Manager Hierarchy** is selected as the team member hierarchy type, the hierarchy is determined exclusively by the Manager field on a user's profile. Changes made to the organization's Role Hierarchy (Setup > Roles) do not affect how team members are derived or how targets are assigned for this hierarchy type.
- Only the person who created the account manager target record can edit the **Target Value**. This restriction applies even to managers and those above the owner in the team member hierarchy.

#### See Also

- [Account Manager Target Distribution Limits](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_usage.htm&release=264.0.0&type=5 "View the defined and used data volume limits of the Account Manager Periodic Target Distribution object in your Salesforce org.")