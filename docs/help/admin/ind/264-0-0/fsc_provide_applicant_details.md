---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f65b9a23b52384cddf17a99f5247625525c917c069fbc1d447a487e0a5c699f2
title: Provide Applicant Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_provide_applicant_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_provide_applicant_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d5abacd1a8b45a24eda495b62827751316620cc18413efa6bd4d6240bdf53b5
description: To provide applicant details for Know Your Customer (KYC) verification, complete the assessment form that’s created for each applicant. The assessment form collects information such as primary information, address details, employment details, the services that the applicants are requesting, and more.
products:
  - Financial Services
release: "264"
---
# Provide Applicant Details

To provide applicant details for Know Your Customer (KYC) verification, complete the assessment form that’s created for each applicant. The assessment form collects information such as primary information, address details, employment details, the services that the applicants are requesting, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210486e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210486e66 ">To submit the assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210486e66 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

If your admin created integration definitions and set up Salesforce for Identity Verification and Anti-Money Laundering (AML) screening of applicants, the onboarding flows call the integration definitions at this stage to start the verification process and screening checks.

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Application Forms** tab.
3. From the Assessments related list, click the assessment record for which you want to submit the responses.
4. Click the **Assessment Form** tab.
5. Follow the instructions in the guided experience and provide your responses.
6. To initiate identity verification, in the Identity Verification step, scan the QR code from your mobile, or click the link in the step.
7. After the identity verification is complete, click **Next**. The results of this step depend on how your adming set up the integration definitions for identity verification.
8. Review the Disclosure and Consent statement and add your digital signature.
9. Upload documents for validation.
    
    The documents are saved as Document Checklist Items and attached to the assessment record. If your admin added the Discovery Framework Document Matrix element to an assessment form, the element dynamically generates a list of documents that respondents must upload. For more information, see [Dynamically Identify the Documents to Upload for an Assessment](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_dynamic_document_identification.htm&type=5&language=en_US).
10. Review the confirmation message.

After you submit the assessment form, the app updates the status of the applicant’s party profile record to Risk Screening. The app also creates a party identity verification record and party screening summary record. The party identity verification record stores information about the identity verification checks done for the applicant. The party screening summary record stores information about the screening checks that were done for the applicant.