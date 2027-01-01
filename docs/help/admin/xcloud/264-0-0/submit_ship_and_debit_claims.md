---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc3d525896a11b9a52f2ac2d9b89df6e60259210fb12aadd598f1320f9c55f4c
title: Submit Ship and Debit Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/submit_ship_and_debit_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.submit_ship_and_debit_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16fd6b0c049600610e49fabb47c334c427b3c13f8c76398a527d03b9cff9a689
description: Partners, dealers, and distributors can submit ship and debit rebate claims either directly or from the Experience Cloud site. You can validate these claims against proof-of-sale documents and verify whether these claims qualify for special pricing terms and benefits. Partners can edit and resubmit claims if there are any errors.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Submit Ship and Debit Claims

Partners, dealers, and distributors can submit ship and debit rebate claims either directly or from the Experience Cloud site. You can validate these claims against proof-of-sale documents and verify whether these claims qualify for special pricing terms and benefits. Partners can edit and resubmit claims if there are any errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35577e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35577e63 ">To create a Ship and Debit Rebate Claim:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35577e63 ">Ship and Debit Process Management User permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin added the Rebate Member Claim Aggregate, Quantity Unit of Measure, Shipped Date, Claim Type, Calculated Amount, Total Adjustment Amount, Approved Amount, Transaction Identifier, Shipped Transaction Identifier, Rebate Payment, and Received Document fields to the Rebate Claim page layout.

1. From the App Launcher, find and select **Rebate Claims**.
2. Click **New**.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d35577e111-option">Field</th>

            <th style="vertical-align:bottom;text-align:left;" id="d35577e111-desc">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e124">Claim Number</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e124">The reference number of the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e133">Program Reference Number</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e133">The reference number of the rebate program that's related to the rebate
              claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e142">Claimed By Account Number</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e142">The reference number of the account of the partner, distributor, or dealer who’s
              submitting the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e151">Claimed By Account</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e151">The account of the partner, distributor, or dealer who’s submitting the rebate
              claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e161">Participating Account Number</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e161">The reference number of the account of a participant in the rebate claim. A
              participant in the claim can be the ship-to or end customer, or the shipper or channel
              partner.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e170">Participating Account</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e170">The account of a participant in the rebate claim. A participant in the claim can be
              the ship-to or end customer, or the shipper or channel partner.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e179">Rebate Member Claim Aggregate</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e179">The Rebate Member Claim Aggregate record related to the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e188">Product Code</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e188">The reference number of the product.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e197">Product</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e197">The product that the rebate claim is submitted for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e206">Quantity</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e206">The quantity of the product that the rebate claim is submitted for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e216">Quantity Unit of Measure</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e216">The unit of measure for the product quantity that the rebate claim is submitted
              for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e225">Sale Price Per Unit</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e225">The actual price of each unit of the product that’s sold to the partner by the
              manufacturer.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e234">Reference Price Per Unit</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e234">The price of a product unit applied as part of a special pricing term or special
              pricing term benefit.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e243">Resale Price Per Unit</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e243">The price that the end-customer bought the product for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e252">Claim Date</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e252">The date of submission of the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e261">Shipped Date</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e261">The date when the product was shipped to end customer.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e271">Claim Type</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e271">Type of the rebate claim.<p>To create a ship and debit rebate claim, select
                <strong class="uicontrol">Ship and Debit</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e285">Claim Amount</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e285">The total amount that the rebate is being claimed for.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e294">Processing Status</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e294">The processing status of the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e303">Processing Status Message</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e303">The message with the details of the rebate claim’s processing status when it isn’t
              completed.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e312">Description</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e312">The description of the claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e321">Calculated Amount</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e321">The calculated rebate claim amount.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e331">Total Adjustment Amount</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e331">The total amount adjusted on the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e340">Approved Amount</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e340">The approved rebate claim amount.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e349">Transaction Identifier</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e349">The identifier of the transaction between the manufacturer and partner, dealer, or
              distributor.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e358">Shipped Transaction Identifier</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e358">The identifier of the transaction between partner, dealer, or distributor and the
              ship-to or end customer.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e367">Rebate Payment</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e367">The rebate payment record related to the rebate claim.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d35577e111-option" id="d35577e376">Received Document</th>

            <td style="vertical-align:top;" headers="d35577e111-desc d35577e376">The received document that this claim is part of.</td>

          </tr>
        </tbody></table>
4. Save your changes.
    
    ![A rebate claim of the claim type Ship and Debit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_claim.png)