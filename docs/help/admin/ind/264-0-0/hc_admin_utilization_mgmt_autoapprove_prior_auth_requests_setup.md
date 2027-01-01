---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4ffc2e0a339726a1706169ab07813365c979a783eff16cc565ba86a6879b1c0
title: Set Up Automatic Approval of Prior Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_autoapprove_prior_auth_requests_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_autoapprove_prior_auth_requests_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9739b6ea9c88f0ac0b640f71c08cb56c3e513dee6db465ec4c563d3aac99e73d
description: To enable instant approval of qualifying prior authorization requests, turn on the Automatic Approval of Prior Authorization Requests setting. Then, clone and configure the Automatically Approve Prior Authorization Requests flow.
products:
  - Health
release: "264"
---
# Set Up Automatic Approval of Prior Authorization Requests

To enable instant approval of qualifying prior authorization requests, turn on the Automatic Approval of Prior Authorization Requests setting. Then, clone and configure the Automatically Approve Prior Authorization Requests flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236908e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236908e68 ">To use Utilization Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236908e68 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236908e68 ">To clone and configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236908e68 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Utilization Management Settings and select **Utilization Management Settings**.
2. Turn on Automatic Approval of Prior Authorization Requests.
    
    This gives you access to the Automatically Approve Prior Authorization Requests flow.
3. From Setup, in the Quick Find box, enter Flows and select **Flows**.
4. Find and select Automatically Approve Prior Authorization Requests.
5. To clone the flow, click **Save As New Flow**.
6. Enter the label and API name of the flow.
7. Save your work.
    
    The newly cloned flow opens in Flow Builder.
8. Review the flow components and configure the flow to set the conditions for autoapproval based on your business requirements.
9. Save and activate your cloned flow.

After a care request of type PreAuthorization is created, the flow runs and checks if the request meets the specified conditions. If the request qualifies for automatic approval, the status of the associated case is updated to Closed and the request outcome of the associated care request extension is updated to Complete.