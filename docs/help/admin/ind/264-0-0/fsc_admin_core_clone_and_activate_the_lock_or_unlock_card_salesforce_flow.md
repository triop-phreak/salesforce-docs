---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e127f8f9360d55cfeced5fa2478ba0afe271ef60dcec51dcd54a6efae18aefd
title: Clone the Lock or Unlock Card Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_lock_or_unlock_card_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_lock_or_unlock_card_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94230815f384cb6e1ab33b21732695e83c5e4f88bd9ff0b2e0476ddbb49e409
description: Show your users the step-by-step instructions to submit a Lock or Unlock Card request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Lock or Unlock Card Salesforce Flow

Show your users the step-by-step instructions to submit a Lock or Unlock Card request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53840e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53840e57 ">To clone the Lock or Unlock Card flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53840e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Lock or Unlock Card orchestration notifies the account that a Lock or Unlock Card request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Lock or Unlock Card orchestration to the Lock or Unlock Card service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Find and select the **Process Lock or Unlock Card** orchestration template.
4. Save your changes.
5. Enter a label and description for the orchestration.
6. Enter ProcessLckUnlckCard as the API name for the orchestration.
7. Save your changes.
8. Refresh the Process Lock or Unlock Card orchestration page.
9. Save and activate the Lock or Unlock Card Flow orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)