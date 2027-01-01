---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95b46bdbfc1e4cbc2121c108cf7b92448066b52372de5ba05b002a5e0fd12f76
title: Select Members for Tier Assessment Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_member_tier_assessment_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_tier_assessment_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27e61fb9581a5bec4cff9abb46c80d2acab11773fcd1f5acf20bf9775e5d7d1f
description: Turn on automatic tier assessment selection to flag members whose qualifying point balance has changed, so your tier change process evaluates only the members who need reassessment.
products:
  - Loyalty Management
release: "264"
---
# Select Members for Tier Assessment Automatically

Turn on automatic tier assessment selection to flag members whose qualifying point balance has changed, so your tier change process evaluates only the members who need reassessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61058e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61058e72 ">To allow automatic selection of members for tier assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61058e72 "><a name="loyalty_member_tier_assessment_selection__ul_gks_4wt_5cc"><!-- --></a>
              <ul id="loyalty_member_tier_assessment_selection__ul_gks_4wt_5cc">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When a member’s qualifying point balance changes due to any action, such as accrual, redemption, escrow rollover, or expiration, Salesforce selects the Eligible for Tier Assessment checkbox in the member’s record.

Loyalty program processes and flows evaluate only the members whose Eligible for Tier Assessment checkbox is selected when assessing and changing member tiers.

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Select Members for Tier Assessment Automatically.

After you turn on the setting:

- If you’re using a Batch Management job to schedule your tier assessment process, add a filter condition to select only the members whose Eligible for Tier Assessment checkbox is selected. If you’re using a Data Processing Engine definition to identify eligible members, add a filter on the Eligible for Tier Assessment checkbox in the definition.
- If you’re using multiple tier groups, perform one of these tasks:
    
    - Add all the tier group assessment processes as child processes of a single parent process, and run the parent process.
    - Run all the processes from the same flow.
    
    If you run a separate process for each tier group, the Eligible for Tier Assessment checkbox is deselected after the first process runs, and the remaining processes won't assess any members.
- If you’re using a custom process, add logic to deselect the Eligible for Tier Assessment checkbox for all assessed members, including members whose tier didn't change. The Change Tier and Change All Tiers or None invocable actions automatically deselect the checkbox for the members they process. For members that your flow evaluates but doesn't pass to these actions, explicitly deselect the checkbox.