---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7988935e35d9fa0dbded7a6971e081aae98fbc6ee92e7861f58930755f10567a
title: Add a Picklist Value for Issued Card Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_configure_issued_card_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_configure_issued_card_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0279d1e9f39e4d3e31e7aa325cda95629036cf2259a469a7e49e9cac8e39ffc
description: To capture the status of issued cards, such as a debit or credit cards, for card related subagents during agent interactions, add the required picklist values to the Status field for the Issued Card object. Complete this step only if you are using the Financial Account Management standard objects.
products:
  - Financial Services
release: "264"
---
# Add a Picklist Value for Issued Card Status

To capture the status of issued cards, such as a debit or credit cards, for card related subagents during agent interactions, add the required picklist values to the Status field for the Issued Card object. Complete this step only if you are using the Financial Account Management standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67397e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67397e69 ">To add picklist values in Status Field in Issued Card Object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67397e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Issued Card, and then select **Issued Card**.
3. Select **Fields & Relationships**.
4. Select **Status**, and add Active picklist value.
5. Save your changes.