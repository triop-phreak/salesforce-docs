---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e622e97fbf0b6d6efd5b95d29d969029a1bb2e56c9e59170ac953a32478f4e3c
title: Customize the Goodwill Repair Flow for Dealers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_psc_set_up_goodwill_repair_svc_proc_for_dealers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_psc_set_up_goodwill_repair_svc_proc_for_dealers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 010db7a4c3360500862c8742da9629b090e359234c57ec5ed763a44c084f5b45
description: For original equipment manufacturers (OEM), users are usually identified through Partner User records, where the Account is directly linked to the User profile. For dealerships, users are usually Standard Users. Since Standard User records don't natively link to a dealership Account, use the Branch Management data model to identify the dealership that the user represents. Update the Create Goodwill Repair Claim flow for enabling this.
products:
  - Automotive
release: "264"
---
# Customize the Goodwill Repair Flow for Dealers

For original equipment manufacturers (OEM), users are usually identified through Partner User records, where the Account is directly linked to the User profile. For dealerships, users are usually Standard Users. Since Standard User records don't natively link to a dealership Account, use the Branch Management data model to identify the dealership that the user represents. Update the Create Goodwill Repair Claim flow for enabling this.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32767e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32767e71 ">To modify a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32767e71 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

## Update the Flow Element

To identify the user's location, you must first find the link between the Running User and their assigned Branch.

1. In Setup, in the Quick Find box, search for Flows, and then click **Flows**.
2. Open the **Create Goodwill Repair Claim** flow and click **Save As New Flow**.
3. Enter a label and API name.
4. Save your changes.
5. Click the plus icon after the Get User Details element, and select **Get Records**.
6. Enter the details as follows.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e170">Field</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e170">Value</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e179">Label</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e179">Get Branch Unit Business Member</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e188">API Name</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e188">GetBranchUnitBusinessMember</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e197">Data Source</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e197">Salesforce Object</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e206">Object</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e206">Branch Unit Business Member</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e166-option" id="d32767e216">Condition Requirements</th><td style="vertical-align:top;" headers="d32767e166-desc d32767e216">All Conditions Are Met (AND)</td></tr></tbody></table>
7. Under Filter Branch Unit Business Member Records, enter a condition with the following details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d32767e230-option" id="d32767e234">Field</th><td style="vertical-align:top;" headers="d32767e230-desc d32767e234">Value</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e230-option" id="d32767e243">Field</th><td style="vertical-align:top;" headers="d32767e230-desc d32767e243">Branch Unit Business Member ID</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e230-option" id="d32767e252">Operator</th><td style="vertical-align:top;" headers="d32767e230-desc d32767e252">Equals</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e230-option" id="d32767e261">Value</th><td style="vertical-align:top;" headers="d32767e230-desc d32767e261">Running User &gt; Id</td></tr></tbody></table>
8. Optionally, enter a condition with the following details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d32767e275-option" id="d32767e279">Field</th><td style="vertical-align:top;" headers="d32767e275-desc d32767e279">Value</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e275-option" id="d32767e288">Field</th><td style="vertical-align:top;" headers="d32767e275-desc d32767e288">Active</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e275-option" id="d32767e297">Operator</th><td style="vertical-align:top;" headers="d32767e275-desc d32767e297">Equals</td></tr><tr class=""><th style="vertical-align:top;" headers="d32767e275-option" id="d32767e306">Value</th><td style="vertical-align:top;" headers="d32767e275-desc d32767e306">True</td></tr></tbody></table>
9. For How Many Records to Store, select **Only the first record**.
10. For How to Store Record Data, select **Automatically store all fields**.
11. Save your changes.

## Modify the Account Identification Formula

Use the flow to find the account associated with a branch when you have the Branch Unit Business Member record.

1. In the Create Goodwill Repair Claimflow, from the navigation menu, open the Toolbox panel.
2. Under Formulas, click **claimAccount**.
3. In the Formula field, enter BLANKVALUE({!Get\_Branch\_Unit\_Business\_Member.BranchUnit.Account.Id}, {!GetAccountIdFromAttributes.TextValue})
4. Click **Done**.
5. Save your changes.
6. Activate your flow.