---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f168e0d3cab1e5ece52f0f6601c05b33940528fb566f0d8a24418b63e4cb6da1
title: Conduct an Admin Review of the Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_admin_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_admin_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e75052ed887762bac073e6b29f5ce53807d12da831ea62d9f867523b4f20cf1
description: As an admin reviewer, you perform the first level of review for any authorization request that’s submitted by the intake coordinator.
products:
  - Health
release: "264"
---
# Conduct an Admin Review of the Authorization Request

As an admin reviewer, you perform the first level of review for any authorization request that’s submitted by the intake coordinator.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134254e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134254e66 ">To conduct an admin review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134254e66 ">Health Cloud Utilization Management, OmniStudio User, and RuleEngine Runtime
              permission sets</td>

          </tr>
        </tbody>
      </table>

During an admin review, you verify whether:

- The member has a member plan
- The service requested is eligible for authorization
- The provider is within the payer network
- The required clinical documents were submitted.

You can also reach out to the provider or member for additional documents.

1. From the App Launcher, find and select the Utilization Management for Payers app.
2. Select the case record to review.
3. Click **Start Admin Review**.
4. Verify eligibility status, authorization details, provider details, and clinical documents.
5. If necessary, upload additional documents that you receive from the provider or member.
6. In the Review Request window, indicate if the clinical documentation is Complete or Incomplete.
7. In Notes, add a comment or observation about the request.
8. When you’re done, click **Submit** to send the request for Nurse review.