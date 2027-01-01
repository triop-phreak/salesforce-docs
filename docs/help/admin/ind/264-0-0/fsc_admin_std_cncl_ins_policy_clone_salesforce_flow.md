---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d068c59a8bb23ccd1ffdafecded215b05ae094a8659c26236de405347b0b59d3
title: Clone the Cancel Insurance Policy Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_cncl_ins_policy_clone_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_clone_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f609839866a843b034f5132ec17a9a031059961cdcfc13564f17584148ca3804
description: Show your users the step-by-step instructions to submit an insurance policy cancellation request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Cancel Insurance Policy Salesforce Flow

Show your users the step-by-step instructions to submit an insurance policy cancellation request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149368e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149368e71 ">To clone the Cancel Insurance Policy flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149368e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Cancel Insurance Policy orchestration notifies the account that an Initiate Vehicle First Notice of Loss request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Cancel Insurance Policy orchestration to the Initiate Vehicle First Notice of Loss service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select **Flow Orchestration Templates** from the list.
5. Find and select the **Process Cancel Insurance Policy** orchestration.
6. Save your changes.
7. Enter a label and a description for the orchestration.
8. Enter ProcCnclInsPolicy as the API name for the orchestration.
9. Save your changes.
10. Refresh the Process Cancel Insurance Policy orchestration page.
11. Activate the flow orchestration.