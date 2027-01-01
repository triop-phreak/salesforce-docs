---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 667ad1db751cef3df87a526db2fde7dba74d2051737af1eff031e1d4151a7bf7
title: Validate Identity Verification and Risk Screening Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_validate_identity_verification_and_risk_screening_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_validate_identity_verification_and_risk_screening_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0d822ce3228361ca2745fd9e4f2e98c9529b37d591a2ac860185a75e9657f6
description: The Work Guide component on the applicant's party profile record page shows the status of the identity verification and AML screening.
products:
  - Financial Services
release: "264"
---
# Validate Identity Verification and Risk Screening Status

The Work Guide component on the applicant's party profile record page shows the status of the identity verification and AML screening.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146897e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146897e66 ">To validate the identity verification and risk screening status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146897e66 ">Financial Services Cloud Extension OR FSC Sales</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Application Forms** tab.
3. From the Applicants section, click the applicant record for whom you want to perform the risk screening.
4. In the Details section, under Party Profile, click the Party Profile record related to the applicant.
5. In the Work Guide component, review the status of the identity verification checks and AML screening for the applicant, and click **Finish**.

If the status on the Work Guide component is Completed, the app calls a flow that updates the stage of the applicant’s party profile record to Document Validation. If the status isn’t completed or is rejected, the app allows the user to retry the identity verification selects and AML screening for the applicant. To review the documents that were uploaded for KYC verification, from the Party Profile record page, go to the Documents tab. Then, use Validate Document to review and validate the documents.