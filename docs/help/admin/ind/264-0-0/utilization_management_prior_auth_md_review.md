---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da78ac3a66a532bfdcf6a57162b8aba5ea896b054dadac59566eeebc5af4228d
title: Conduct a Medical Director Review of the Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_md_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_md_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a2c5ca95795c432694e210dea31137329adf4d6c3e007d46b1d6d7afc192220
description: As a medical director, you’ve the final say on an authorization request. Similar to the utilization management nurse, you determine the medical appropriateness of inpatient, outpatient, and pharmacy services by reviewing clinical information and applying evidence-based guidelines.
products:
  - Health
release: "264"
---
# Conduct a Medical Director Review of the Authorization Request

As a medical director, you’ve the final say on an authorization request. Similar to the utilization management nurse, you determine the medical appropriateness of inpatient, outpatient, and pharmacy services by reviewing clinical information and applying evidence-based guidelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58409e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58409e66 ">To conduct a medical director review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58409e66 ">Health Cloud Utilization Management, OmniStudio User, and RuleEngine Runtime
              permission sets</td>

          </tr>
        </tbody>
      </table>

Perform a comprehensive clinical review of the request and ensure quality parameters are met by:

- Verifying member eligibility, member plan coverage benefits and limits, diagnosis details, and previous requests
- Ensuring that the right quantities of requested services are approved based on the member’s benefit limits
- Requesting supporting documents for gathering additional inputs
- Verifying comments from previous reviewers
- Clearly and accurately maintaining notes about each service and document
- Documenting all communication and decision-making, ensuring that the member and provider can easily refer to and understand your decision
- Meeting appropriate turn-around times for clinical reviews
- Communicating the final decision, either Approval or Denial, to the provider and member.

1. From the App Launcher, find and select the Utilization Management for Payers app.
2. Select the case record to review.
3. Click **Start Medical Director Review**.
4. Verify information such as member details, requesting provider details, clinical documents, notes, and previous decision.
5. Upload additional documents that you receive from the provider.
6. In the Clinical Review section:
    1. Indicate the status of the clinical documentation and clinical guidelines based on your review.
    2. Select the approved level of care.
    3. Specify the approved quantity of each service or diagnosis code. Based on the requested and approved quantity, the decision for each item is auto-populated to Approved, Denied, or Partially Approved.
7. In the Review Decision section, specify your decision on the request, the reason, and any notes or comments.
8. When you’re done, click **Submit**.