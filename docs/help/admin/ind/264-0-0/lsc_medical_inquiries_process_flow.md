---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0053241a56d6420a6842005dd413ee2865eefe767ac114ef60d6f3622301ff47
title: Medical Inquiry Process Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_process_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_process_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86c298dbdfce8d57a15b741af53b6e377818531beed077b300e8486edf7b035d
description: Medical inquiries transition through five distinct stages. Specific user roles for user personas such as Sales Representative and Medical Science Liaison help govern all system access and actions.
products:
  - Life Sciences
release: "264"
---
# Medical Inquiry Process Flow

Medical inquiries transition through five distinct stages. Specific user roles for user personas such as Sales Representative and Medical Science Liaison help govern all system access and actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Inquiry Lifecycle and Role Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166575e68">Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166575e71">Process and Actionable Steps</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e68 ">Draft </td>

            <td data-label="Process and Actionable Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e71 ">
              <p>Sales representative creates an inquiry by capturing inquiry details (medical,
                adverse events or quality complaints), selecting the healthcare professional (HCP)
                account, adding products and response preferences, and attaching documents or
                photos.</p>
              <p style="margin-bottom:0;">Note: Sales representative can create or edit the inquiry questions in
                this stage but can't author or view medical answers. Draft is the default stage
                for new inquiries.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e68 ">Signed</td>

            <td data-label="Process and Actionable Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e71 ">Sales representative reviews inquiry details, adds signature, attests the
              request, and is ready to submit the record to the MSL queue.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e68 ">Submitted</td>

            <td data-label="Process and Actionable Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e71 ">Sales representative submits the inquiry, which then moves to the MSL queue.
              MSL reviews and triages the incoming queue and is ready to take ownership of the
              inquiry.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e68 ">Assigned</td>

            <td data-label="Process and Actionable Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e71 ">MSL assigns the inquiry to self and takes ownership of the inquiry. MSL
              consults the answer library, attaches approved materials, adds multiple responses
              per question.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e68 ">Responded</td>

            <td data-label="Process and Actionable Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d166575e71 ">
              <p>MSL submits the response and moves the status to Responded. Sales
                representative and MSL view the final response in read-only mode.</p>
              <p style="margin-bottom:0;">Sales
                representative conveys the response to the HCP via the preferred channel and
                performs follow-up activities.</p>
            </td>

          </tr>
        </tbody>
      </table>