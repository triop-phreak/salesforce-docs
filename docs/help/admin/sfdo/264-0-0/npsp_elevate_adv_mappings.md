---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cd06105155d2bfbd182fa6368a0286fff4bfae878cc223095a725fcfe78d50c
title: Advanced Mappings for Elevate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_elevate_adv_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_elevate_adv_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 190c305e11d88e2e78a9f9cbc855a6c9420165656b8d00470009808f07159c62
description: NPSP includes field mappings that allow transactions to flow from Elevate into NPSP.
products:
  - Nonprofit
release: "264"
---
# Advanced Mappings for Elevate

NPSP includes field mappings that allow transactions to flow from Elevate into NPSP.

NPSP includes these field mappings that allow transactions to flow from Elevate into NPSP.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Do not change any of the field mappings that come as default with the package, as this could cause issues with your payment processing.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46609e51">Source Field - NPSP Data Import object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46609e54">Target Field - Payments object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46609e57">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p> Donation Elevate Recurring ID </p>
              <p style="margin-bottom:0;">(npsp__Donation_Elevate_Recurring_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Elevate Recurring ID </p>
              <p style="margin-bottom:0;">(npsp__CommitmentId__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The external, unique ID of the Recurring Donation in Elevate that this donation Opportunity is linked to.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Authorized Date </p>
              <p style="margin-bottom:0;">(npsp__Payment_Authorized_Date__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Authorized Date </p>
              <p style="margin-bottom:0;">(npsp__Authorized_Date__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The date and time the transaction was authorized.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Authorized UTC Timestamp </p>
              <p style="margin-bottom:0;">(npsp__Payment_Authorized_ UTC_Timestamp__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Authorized UTC Timestamp </p>
              <p style="margin-bottom:0;">(npsp__Authorized_UTC_Timestamp__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The exact date and time (down to the millisecond) from the payment gateway that this transaction was successfully authorized.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Card Expiration Month </p>
              <p style="margin-bottom:0;">(npsp__Payment_Card_Expiration_Month__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Card Expiration Month </p>
              <p style="margin-bottom:0;">(npsp__Card_Expiration_Month__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The expiration month of the card used for this transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Card Expiration_Year </p>
              <p style="margin-bottom:0;">(npsp__Payment_Card_Expiration_Year__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Card Expiration Year </p>
              <p style="margin-bottom:0;">(npsp__Card_Expiration_Year__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The expiration year of the card used for this transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Card Last 4 </p>
              <p style="margin-bottom:0;">(npsp__Payment_Card_Last_4__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Card Last 4 </p>
              <p style="margin-bottom:0;">(npsp__Card_Last_4__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The last four digits of the card used for this transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Card Network </p>
              <p style="margin-bottom:0;">(npsp__Payment_Card_Network__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Card Network </p>
              <p style="margin-bottom:0;">(npsp__Card_Network__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The card network of the card used for this transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Elevate Created Date </p>
              <p style="margin-bottom:0;">(npsp__Payment_Elevate_Created_Date__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Elevate Payment Created Date </p>
              <p style="margin-bottom:0;">(npsp__Elevate_Payment_Created_ Date__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The date and time the transaction was created.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Elevate Created UTC Timestamp </p>
              <p style="margin-bottom:0;">(npsp__Payment_Elevate_Created_ UTC_Timestamp__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Elevate Payment Created UTC Timestamp </p>
              <p style="margin-bottom:0;">(npsp__Elevate_Payment_Created_ UTC_Timestamp__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The exact date and time (down to the millisecond) from Elevate that the transaction was created.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Elevate ID </p>
              <p style="margin-bottom:0;">(npsp__Payment_Elevate_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Elevate Payment ID </p>
              <p style="margin-bottom:0;">(npsp__Elevate_Payment_ID__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The unique ID for this transaction from Elevate.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Elevate Original Payment ID </p>
              <p style="margin-bottom:0;">(npsp__Payment_Elevate_Original_ Payment_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Elevate Original Payment ID </p>
              <p style="margin-bottom:0;">(npsp__Elevate_Original_Payment_ID__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">For refunds only. Shows the ID of the original payment transaction from Elevate.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Gateway ID </p>
              <p style="margin-bottom:0;">(npsp__Payment_Gateway_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Gateway ID </p>
              <p style="margin-bottom:0;">(npsp__Gateway_ID__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The ID of the payment gateway that processed this transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Gateway Payment ID </p>
              <p style="margin-bottom:0;">(npsp__Payment_Gateway_Payment_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Gateway Payment ID </p>
              <p style="margin-bottom:0;">(npsp__Gateway_Payment_ID__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The unique ID for this transaction from the payment gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Origin ID </p>
              <p style="margin-bottom:0;">(npsp__Payment_Origin_ID__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Origin ID </p>
              <p style="margin-bottom:0;">(npsp__Origin_ID__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The ID for the system where the transaction was initiated.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Origin Name </p>
              <p style="margin-bottom:0;">(npsp__Payment_Origin_Name__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Origin Name </p>
              <p style="margin-bottom:0;">(npsp__Origin_Name__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The name of the system where the transaction was initiated.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Origin Type </p>
              <p style="margin-bottom:0;">(npsp__Payment_Origin_Type__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Origin Type </p>
              <p style="margin-bottom:0;">(npsp__Origin_Type__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">The type of system used to initiate the transaction. Available values include Engagement Hub, Giving Page, Payments API, Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Source Field - NPSP Data Import object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e51 ">
              <p>Payment Type </p>
              <p style="margin-bottom:0;">(npsp__Payment_Type__c)</p>
            </td>

            <td data-label="Target Field - Payments object" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e54 ">
              <p>Type </p>
              <p style="margin-bottom:0;">(npsp__Type__c)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46609e57 ">Indicates the type of transaction.</td>

          </tr>
        </tbody>
      </table>