---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5327c496128fd44b0406467d835ea1b6e26a6fb40f620e34ce82769724db171d
title: Integration Definitions Required for Loan-Related Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_integration_definitions_required_for_loan_related_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_integration_definitions_required_for_loan_related_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0da4c8da77d6f15b9534d0e350b7f87736fdbcb69c548c87c129825a8a152a60
description: You must create certain integration definitions to integrate with external service providers for loan origination services.
products:
  - Financial Services
release: "264"
---
# Integration Definitions Required for Loan-Related Integrations

You must create certain integration definitions to integrate with external service providers for loan origination services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here’s the list of integration definitions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can create integration definitions with names that suit your business needs. However, using the names recommended in the table ensures a smooth experience with the sample Digital Lending—India sample application. If you use different names, you must then adjust the default sample application accordingly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26923e72">Integration Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26923e75">Loan Origination Service</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaPanAuthenticationIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d26923e75 ">Permanent Account Number (PAN) authentication</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaPANAdvancedAuthIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaNameMatchIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Name match with PAN card</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaAddressMatchIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Address match with Aadhaar card</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaAMLScreeningIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Anti-Money Laundering (AML) risk screening</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEmploymentVerificationIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Employment verification</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaBankAcctVerificationIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Bank account verification</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaIFSCCodeCheckIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Indian Financial System Code (IFSC) check</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaVKYCAddNewCustomerIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d26923e75 ">Video Know Your Customer (Video KYC) process</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaVKYCGenerateCustomerTokenIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaVKYCGenerateSessionTokenIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaVKYCGenerateWebLinkIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaAddVPDCustomerIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d26923e75 ">Video Personal Discussion (Video PD) process</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaVPDGenerateSessionTokenIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaGenerateVPDWebLinkIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaKycOcrPlusIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">KYC for PAN with OCR (Optical Character Recognition)</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaMobileOTPIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d26923e75 ">Mobile number authentication with OTP</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaMobileStatusIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaMobileDetailIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEmailAdvancedAuthIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Email verification</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaFaceMatchIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Face Match</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaITROCR</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">ITR-V (Income Tax Return - Verification) form extraction with OCR</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaGetForm16DetailsIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Form 16 extraction with OCR</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEmailFraudCheckIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Email fraud check</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaRCAdvancedIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Vehicle Registration Certificate (RC) authentication</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaPropertyTaxIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Property Tax verification</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaESignSessionIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d26923e75 ">E-Sign</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaESignGetDocumentIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaAadhaarKycOcrPlusIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Aadhaar KYC Optical Character Recognition (OCR)</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaESignSessionIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Send for ESign</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaESignGetDocumentIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Get Status for ESign</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaESignSessionIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Send for EStamp</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEStampGetDocumentIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Get Status for EStamp</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaPANProfileDetailedIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Pan Profile Details</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaOCRChequeIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Cheque Optical Character Recognition (OCR)</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEmployerSearchIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Employer Search and Employees' provident Fund Organisation (EPFO) Status Check
            </td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaEmployeeSearchIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Employee Search</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaForm16AuthIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e75 ">Form 16 Authentication</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaSelfieLivenessCheckIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d26923e75 ">Selfie Liveness Check</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaLivenessStatusIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaRegisterUPIMandateIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d26923e75 ">Mandate Registration</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaRegisterMandateIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaGetMandateStatusIntegDef</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaUpiFeePaymentIntegDef</td>

            <td data-label="Loan Origination Service" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d26923e75 ">UPI Debit Request</td>

          </tr>
          <tr class="">
            <td data-label="Integration Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d26923e72 ">DigitalLendingIndiaUpiFeePaymentStatusIntegDef</td>

          </tr>
        </tbody>
      </table>