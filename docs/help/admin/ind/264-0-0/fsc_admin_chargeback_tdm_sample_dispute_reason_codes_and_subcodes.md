---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bffd7d12f5c6eb299293e363130bf571dcf210bfda3cade70bb936a98a5cf1e6
title: Sample Dispute Reason Codes and Subcodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0317076bc12c804aeab2b8e124d3d670dc888fbdafca1879a3346a4c1e30ceae
description: Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.
products:
  - Financial Services
release: "264"
---
# Sample Dispute Reason Codes and Subcodes

Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.

Transaction Dispute Management uses standardized reason codes from major payment networks like Mastercard, Visa, and ACH to categorize transaction disputes. Each network has its own set of codes that define the specific reason for a dispute. For example, Mastercard reason code 4853 covers cardholder disputes, Visa reason code 10 covers fraud-related disputes, and ACH reason code ACH04 indicates that a transaction wasn’t authorized.

Think of a main reason code from a payment network as a broad category for a dispute. In Transaction Dispute Management, the specific details within that category are represented as reason subcodes. For example, the Mastercard reason code 4853 represents the general category of Cardholder Disputes. A specific complaint from a cardholder, such as Goods or Services Not Provided, is a detailed reason within that category. Salesforce captures this specific reason as a reason subcode that’s linked to the main reason code of 4853.

To manage disputes across all payment types, create dispute reason records for every Mastercard, Visa, and ACH reason code and reason subcode you handle. This setup makes sure that you accurately process disputes for those payment types.

This example shows how Transaction Dispute Management maps reason codes and subcodes from different payment networks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The reason codes and code names in this table are only for reference and can be outdated. For a list of the latest reason codes and code names, see the official payment network documentation.

## Visa Reason Codes and Subcodes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e64">Payment Network</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e67">Reason Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e70">Reason Code Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e73">Reason Subcode</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e76">Reason Subcode Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Payment Network" class="slds-cell-wrap" rowspan="23" style="vertical-align:top;" headers="d55688e64 ">Visa</td>

            <td data-label="Reason Code" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d55688e67 ">10</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d55688e70 ">Fraud</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">0</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Lost</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">1</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Stolen</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">2</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Issuer Reported Counterfeit</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">3</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Fraudulent Application</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">4</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Issuer Reported Counterfeit</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">5</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Miscellaneous/Account Takeover</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">6</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Fraudulent use of Account Number</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">7</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Acquirer Reported</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">A</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Incorrect Processing</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">B</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Account or Credentials Takeover</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">C</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Merchant Misrepresentation</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">D</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Manipulation of Account Holder</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e67 ">11</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e70 ">Authorization</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">11</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Authorization</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e67 ">12</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e70 ">Processing Error</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">12</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Processing Error</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d55688e67 ">13</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d55688e70 ">Consumer</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.1</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Merchandise/Services Not Received</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.2</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Cancelled Recurring Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.3</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Not as Described or Defective Merchandise/Services</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.4</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Counterfeit Merchandise</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.5</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Misrepresentation</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.6</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Credit Not Processed</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.7</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Cancelled Merchandise/Services</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.8</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Original Credit Transaction Not Accepted</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e73 ">13.9</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e76 ">Non-Receipt of Cash at an ATM</td>

          </tr>
        </tbody>
      </table>

## Mastercard Reason Codes and Subcodes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e348">Payment Network</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e351">Reason Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e354">Reason Code Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e357">Reason Subcode</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e360">Reason Subcode Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Payment Network" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d55688e348 ">Mastercard</td>

            <td data-label="Reason Code" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d55688e351 ">4808</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d55688e354 ">Authorization-Related Chargebacks</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">1</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Warning Bulletin File</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">2</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Account Number Not on File</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">3</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Required Authorization Not Obtained</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">4</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Expired Chargeback Protection Period</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">5</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Multiple Authorization Requests</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">6</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Cardholder-Activated Terminal (CAT) 3</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d55688e351 ">4853</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d55688e354 ">Cardholder Disputes</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">1</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Cardholder Dispute of a Recurring Transaction</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">2</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Goods or Services Not Provided</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">3</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">No-Show Hotel Charge</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">4</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Addendum Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">5</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Credit Not Processed</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">6</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Goods/Services Not as Described or Defective</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">7</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Digital Goods $25 or Less</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">8</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Counterfeit Goods</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">9</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Transaction Did Not Complete</td>

          </tr>
          <tr class="">
            <td data-label="Reason Subcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e357 ">10</td>

            <td data-label="Reason Subcode Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e360 ">Credit Posted as a Purchase</td>

          </tr>
        </tbody>
      </table>

## ACH Reason Codes and Subcodes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e554">Payment Network</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e557">Reason Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e560">Reason Code Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e563">Reason Subcode</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55688e566">Reason Code Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Payment Network" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d55688e554 ">ACH</td>

            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH01</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">The amount is different from what I authorized</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d55688e563 ">1</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Fraud</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH02</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">The date is different from what I authorized</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Consumer Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH03</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">The transaction was incomplete, and my payee didn't receive funds</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Processing Error</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH04</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">I revoked my authorization for this debit</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d55688e563 ">2</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Fraud</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH05</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">Both a check and an debit for the same transaction were presented for my
              account</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Consumer Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH06</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">I didn't receive notice that my check maybe converted to an ACH debit</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Processing Error</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH07</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">My check was altered, the signatures were not authentic or authorized, or the
              amount debited was not the same as the written check amount</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55688e563 ">3</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Fraud</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH08</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">The document used for this debit was not an eligible source document</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Consumer Dispute</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH09</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">This transaction posted more than once.</td>

            <td data-label="Reason Subcode" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55688e563 ">4</td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Processing Error</td>

          </tr>
          <tr class="">
            <td data-label="Reason Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e557 ">ACH10</td>

            <td data-label="Reason Code Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e560 ">
              <p style="margin-bottom:0;">I never authorized this company to debit/credit my account</p>
            </td>

            <td data-label="Reason Code Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55688e566 ">Fraud</td>

          </tr>
        </tbody>
      </table>