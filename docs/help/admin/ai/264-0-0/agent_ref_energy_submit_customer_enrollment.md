---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf9cdf3932924dab6369cc309673d78e0bfa2476c0fc6f3ec7b8890420052e6b
title: Energy & Utilities | Submit Customer Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_energy_submit_customer_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_submit_customer_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fff5b04b30d36ddd845b1051027badd4e9402a2953efddff5f4d70866e751ea3
description: Submits a tariff enrollment order for a known Energy & Utilities customer using the provided customer details, pricing details, and service points.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Energy & Utilities | Submit Customer Enrollment

Submits a tariff enrollment order for a known Energy & Utilities customer using the provided customer details, pricing details, and service points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> , and<strong> Developer</strong> Editions with the Agentforce for Energy &amp; Utilities add-on or included in Agentforce 1 Energy &amp; Utilties Edition. Requires each user to have the Agentforce for Energy &amp; Utilities add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150689e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150689e70 ">To enable agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150689e70 ">
            <p>Manage AI Agents AND the admin user permission for the agent type you want to
              create</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150689e70 ">To build and manage agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150689e70 ">
            <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize
              Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">SubmitCustomerEnrollment</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Submit Order Enrollment</p>
              <p style="margin-bottom:0;">(submitOrderEnrollment)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.energy_agentforce_for_energy_tariff_comparison.htm&amp;language=en_US" target="_blank">Agentforce for Energy Tariff Comparison</a></td>

          </tr>
        </tbody>
      </table>