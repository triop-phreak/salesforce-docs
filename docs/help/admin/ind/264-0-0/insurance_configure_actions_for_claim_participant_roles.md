---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc82332a357ea1c49136e986a42f5a0471a696625446c3365d14ec275ce82659
title: Configure Actions for Claim Participant Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_actions_for_claim_participant_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_actions_for_claim_participant_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49f82b8424b85fc518d67dbf5925d687ac1754befa80cec8bdec4bd74da7675b
description: Customize actions that apply to each claim participant role. For example, show the Refresh Credit Score action for all claimants, and the OFAC Search action only for first-party claimants.
products:
  - Insurance
release: "264"
---
# Configure Actions for Claim Participant Roles

Customize actions that apply to each claim participant role. For example, show the Refresh Credit Score action for all claimants, and the OFAC Search action only for first-party claimants.

After users add claim participants to a claim, the action dropdown for each participant shows the actions configured for that participant's roles.

![Claim participant action dropdown that shows role-based actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimparticipant_actions_multiroles.png)

1. From the App Launcher, find and select Vlocity Actions.
2. Click **New**.
3. Enter a name and configure other settings for the action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Vlocity Actions Name</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The name of the action.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Applicable Type</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select <strong class="uicontrol">ClaimParticipant</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Applicable User Profile</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select All.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Active</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select this checkbox to make this action active and available.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Label</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The label to show users for this action.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Filter</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The claim participant roles that display this action. Enclose values with spaces in single quotes and separate multiple values with commas.</p>
                  <p>Format: <kbd>Roles IN (&lt;role&gt;,&lt;role&gt;,&lt;role&gt;)</kbd>
                  </p>
                  <p style="margin-bottom:0;">Example: <kbd>Roles IN ('First Party Claimant','Third Party Claimant')</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![RefreshCreditScore Vlocity Action for claim participant](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/action_refreshcreditscore_800.png)