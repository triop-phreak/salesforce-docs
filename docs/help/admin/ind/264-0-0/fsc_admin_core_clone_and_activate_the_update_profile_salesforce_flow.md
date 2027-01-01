---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d82e2c2af8d758b92ff3c18659a4e7d887813215555846f2b696bd9c0897b67c
title: Clone and Activate the Update Profile Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_update_profile_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_update_profile_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5381c117eaf030d044417805c0832bfd4fa7978d4b08a1de2e693f6a1202b0c6
description: Show your users the step-by-step instructions to submit an Update Profile request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Update Profile Salesforce Flow

Show your users the step-by-step instructions to submit an Update Profile request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93283e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93283e57 ">To clone the Update Profile flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93283e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Update Profile orchestration notifies the account that an Update Profile request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Update Profile orchestration to the service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Find and select the **Process Update Profile** orchestration template.
4. Save your changes.
5. Enter a label and a description for the orchestration.
6. Enter ProcessUpdateProfile as the API name for the orchestration.
7. Save your changes.
8. Refresh the Process Update Profile orchestration page.
9. Save and activate the Update Profile Flow Orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)