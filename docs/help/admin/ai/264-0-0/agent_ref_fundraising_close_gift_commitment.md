---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e51f15b99af872d8aa0ad46970f181beb08f07af991e3254d6f50fa5ae95015
title: Fundraising | Close Gift Commitment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fundraising_close_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fundraising_close_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bfbab469a370051c11070eb22077fc9e7eb1cf9d880f080cf4bdd8887e854a
description: Closes a gift commitment by updating the status of all unpaid and failed transactions to Closed. Returns a confirmation that the gift commitment will be closed on the specified date.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Fundraising | Close Gift Commitment

Closes a gift commitment by updating the status of all unpaid and failed transactions to Closed. Returns a confirmation that the gift commitment will be closed on the specified date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofit add-on or included in Agentforce 1 Nonprofit Edition. Requires each user to have the Agentforce for Nonprofit add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214449e88">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214449e88 ">To use the Donor Support Agent in Experience Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214449e88 ">
            <p>FundraisingExperienceCloud</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Donations with Agentforce in
              Experience Cloud</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d214449e88 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Close Gift Commitment is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CloseGiftCommitment</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Invocable Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>