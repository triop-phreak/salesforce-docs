---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ec1cee992d0ed0fc1687b683e7c097a58f690900b45fc4c061979e8d1ac811
title: Activate the Milestone Creation and Record Alert Flows for Repossession Notices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_activate_milestone_creation_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e6453b906d3ce2f488ddb28d08a0bd4e36fa65947d36989db425850512116b1
description: Clone and activate the reference flows that create Collection Plan and Financial Account Milestones from repossession notice logs, and that alert on missing notices.
products:
  - Automotive
release: "264"
---
# Activate the Milestone Creation and Record Alert Flows for Repossession Notices

Clone and activate the reference flows that create Collection Plan and Financial Account Milestones from repossession notice logs, and that alert on missing notices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110310e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110310e63 ">To clone and activate the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110310e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110310e63 ">To activate and refresh the decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110310e63 ">Industries Repossession Management, cloned with the Repossession Compliance
              Administrator system permission enabled</td>

          </tr>
        </tbody>
      </table>

Configure your repossession notice rules first. See [Configure Repossession Notice Rules](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_configure_notice_rules.htm&type=5&language=en_US). Also add a Milestone Type value for each Repossession Notice Rule and Notice Log notice type on Collection Plan Milestone (and on Financial Account Milestone, if you use it) in Object Manager. This lets the flow set each milestone's type directly. See [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US). If a notice type value is missing on Milestone Type, the milestone-creation flow can't set it, and the Repossession Notice Log fails to save with an INVALID\_OR\_NULL\_FOR\_RESTRICTED\_PICKLIST error.

1. From **Setup**, in the Quick Find box, enter **Decision Tables**, and then select **Decision Tables**.
2. Activate and refresh the Repossession Notice Rule Eligibility decision table first.
    
    The record-alert flow depends on it and errors if it's still inactive when it runs.
3. From **Setup**, in the Quick Find box, enter **Flows**, and then select **Flows**.
4. Open **Repossession: Create Compliance Milestone**.
5. Clone the flow.
    
    Salesforce ships it as an inactive reference flow, so you activate your own copy.
6. In your cloned flow, set each milestone's Milestone Type directly to the value that matches its notice type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note The shipped flow uses a MilestoneTypeFormula resource that defaults most notice types to one DEFAULT value. As a result, multiple milestones appear grouped under one type on the Collection Plan. Remove that dependency on the formula and set each Milestone Type directly to the value matching its notice type (the same values you added in [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US)). Then each notice creates its own individual milestone.
7. Activate your cloned flow.
8. Open **Record Alerts for Repossession Compliance**, and clone it the same way.
    
    This flow triggers when a Repossession is created. It creates a record alert for each required notice type that the decision table flags as missing, and one additional alert when every required notice type has been sent. By default, each alert expires 30 days after creation. Edit the flow if your business needs a different expiry.

When a Repossession Notice Log is created against a matching Repossession Notice Rule, your cloned flow creates a Collection Plan Milestone or Financial Account Milestone based on that log's anchor record, with the Milestone Type set to the value matching the log's notice type. When a required notice's log is missing, a record alert calls out the missing notice type.

See also: [Collection Plan Milestones for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collection_plan_milestones.htm&type=5&language=en_US) and [Activate the Milestone Expiry Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&type=5&language=en_US).