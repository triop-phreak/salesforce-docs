---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b006dd3586578e7216ea171f90100356382e89a854640487ab68a57b6f41de
title: Direct Billing and Auto Pay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_direct_billing_and_auto_pay_omnistudio_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_direct_billing_and_auto_pay_omnistudio_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 288738b781991d6a9936d8d16044f4a7627212e7cb58250f5b719571000d3279
description: Policyholder, agents, and admin users can set up the option of either automatic payments for their insurance premiums or they can have bills sent directly to them and take responsibility of paying them on time.
products:
  - Insurance
release: "264"
---
# Direct Billing and Auto Pay

Policyholder, agents, and admin users can set up the option of either automatic payments for their insurance premiums or they can have bills sent directly to them and take responsibility of paying them on time.

## Direct Billing and Auto Pay OmniScript

The direct billing and auto pay OmniScript are available in the OmniStudio OmniScript Designer under Type/Subtype: insFSC/setUpDirectBilling and Version: SetUpDirectBilling.

Here's what's in OmniScript:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d340126e47">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d340126e53">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d340126e59">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d340126e65">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">getPolicyDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Retrieves date from InsPolicy and Policy. It then converts the data so that it can be displayed to the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">getAccountInformation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Extracts data from Account and converts it to JSON output.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">Ins_ReadAccountDetails_PaymentPlanOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">billingOptionsSetUp</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Displays the form for the user to select a billing option.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">billMethod</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Displays the form for the user to select a payment method.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">setUpPaymentMethods</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Displays the form for the user to enter more information about the payment method.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">OneTimePayment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">createPaymentMethod</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Takes the user data and assigns it to fields in setUpPaymentMethods.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">Ins_PostPaymentMethod_FSCPaymentPlansOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">setUpPaymentMode</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Displays the form to select a payment frequency.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">createBillingAccountAutoPay</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">If the user selected Auto pay, this component takes the user data and assigns it to fields in billMethod and setUpPaymentMode.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">Ins_PostFSCBillingAccount_PaymentPlanOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">createBillingAccountDirectBill</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">If the user selected direct billing, this component takes the user data and assigns it to fields in billMethod and setUpPaymentMode.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">ns_PostFSCDirectBillingAccount_PaymentPlanOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">updatePolicyBillingDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Assigns values to the payment due date and frequency.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">updatePolicyDetails_BillingSetUpOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">transformForConfirmation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Retrieves details from policydetails and converts it to JSON to be displayed in the confirmation FlexCard.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">transForConfirmation_DirectBillingOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e47 ">
              <p style="margin-bottom:0;">confirmationStep</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e53 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e59 ">
              <p style="margin-bottom:0;">Displays a payment confirmation message to the user.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d340126e65 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Set Up Direct Billing](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_direct_billing_omnistudio.htm&release=264.0.0&type=5)**  
    Policyholders, agents, and admin users can set up direct billing from the Lex Console.
- **[Set Up Auto Pay](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_auto_pay_omnistudio.htm&release=264.0.0&type=5)**  
    Policyholders, agents, and admin users can set up automatic payments from the Lex Console.