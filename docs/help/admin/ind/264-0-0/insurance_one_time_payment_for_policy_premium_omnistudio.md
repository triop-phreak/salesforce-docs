---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff12c56b5e34c90b14a0d6826cb229191093100efe791c2fa3830fc175e3dc04
title: One-Time Payment for Policy Premium
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_one_time_payment_for_policy_premium_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_one_time_payment_for_policy_premium_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e2d1e214f4ec01f4e8aef944b54abfe87aa991cd8fd7ec08702dfada5002df3
description: Policyholder and admin users can now pay monthly or quarterly premiums directly from the policy in the Lex Console. Read on for instructions on how to make a one-time payment.
products:
  - Insurance
release: "264"
---
# One-Time Payment for Policy Premium

Policyholder and admin users can now pay monthly or quarterly premiums directly from the policy in the Lex Console. Read on for instructions on how to make a one-time payment.

This option is not available for annual payments as that is handled in the [Issue Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_policy_business_processes.htm&release=264.0.0&type=5 "We've created an Issue Policy business process that takes a quote and issues an insurance policy. This business process is reused across multiple lines of business.") business process.

## One-Time Payment OmniScript

The one-time payment OmniScript is:

- Type/Subtype: insFSC/policypayment
- Version: LWC-PolicyPayment

The one-time payment option is visible on the Lex Console for policies where the paid-to date is earlier than today. This means that the tenure of the previous payment should have ended any time before the day you want to make the next payment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259340e76">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259340e82">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259340e88">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259340e94">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">getPolicyDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">Retrieves date from InsurancePolicy and converts it to data that can be displayed to the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">Ins_ExtFSCPolicyPaymentInfo_billPayOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">policydetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">Displays the policy details to the user along with payment options.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">ach</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">If selected by the user, displays a form to collect electronic check payment details.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">CreditCard</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">If selected by the user, displays a form to collect credit card details.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">applyPayment</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">Creates a premium transaction and also reactivates a Pending Lapse policy if the premium paid is more than the requisite amount for that term.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">OneTimePayment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">transformForConfirmation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">Retrieves details from policydetails and converts it to JSON to be displayed in the confirmation FlexCard.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">ins_transformForPaymentConfirmationOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e76 ">
              <p style="margin-bottom:0;">paymentConfirmation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e82 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e88 ">
              <p style="margin-bottom:0;">Displays a payment confirmation message to the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d259340e94 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's how policyholders and admin users can perform the payment from the Lex Console:

1. Open the policy that you want to make the payment for and from **Actions**, the click **One-Time Payment**.
2. Enter the **Payment Date**.
3. Select a **Method of Payment** and click **Proceed to Pay**.
4. Enter payment details and click **Next**.
5. That's it! You see a confirmation if you payment is approved. To see your policy, click **View Policy**.

- **[Use the One-Time Payment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_one_time_payment_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    Use the One-Time Payment OmniScript to help your user make a single payment.