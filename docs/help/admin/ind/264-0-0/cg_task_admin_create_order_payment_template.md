---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf8ebd305fcbf20d12f1b23e6a336d2e6d89becb01ae4542bd91e36f81bd96d
title: Create an Order Payment Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_order_payment_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_payment_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827467dbd196bba6c0592c9976546e1135363c35bf3eea8e3bf09d491ecd05cc
description: Create an order payment template to define the payment methods used for orders.
products:
  - Consumer Goods
release: "264"
---
# Create an Order Payment Template (Enhanced Model)

Create an order payment template to define the payment methods used for orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107367e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e64 ">To create order payment templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Payment Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107367e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107367e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107367e120 d107367e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Order Payment Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">The name of the order payment template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">Indicates whether a template is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">Sales org of an order payment template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107367e120 d107367e123 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Description Language 1/2 /3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">Description of an order payment template in the languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107367e120 d107367e123 ">Payment Type</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Payment Method</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>The payment methods for a payment. The options are: </p>
                  <ul>
                    <li>Check</li>
                    <li>Cash</li>
                    <li>Deduction</li>
                    <li>Credit Card</li>
                    <li>Money Order</li>
                    <li>Debit Card</li>
                    <li>Expense</li>
                    <li>Multiple</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Debit Credit Payment</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether the payment is completed using a debit or credit card. The options
                    are: </p>
                  <ul>
                    <li>None (default)</li>
                    <li>Debit</li>
                    <li>Credit</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107367e120 d107367e123 ">Attributes</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Effective Date Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether an
                    effective
                    date must be entered when collecting a payment. The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Expiration Date Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether
                    expiry
                    date must be entered when collecting a payment. The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Bank Code Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether bank code must be entered when collecting a payment. The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Account Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether a bank account number must be entered when collecting a payment.
                    The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Holder Name Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether bank account holder name must be entered when collecting a
                    payment. The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">CSC Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether Card Security Code must be entered when collecting a payment. The
                    options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Item Number Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether means of payment number must be entered when collecting a payment.
                    The options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Institute Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates whether the bank name must be entered when collecting a payment. The
                    options are:</p>
                  <ul>
                    <li>None (default)</li>
                    <li>Optional</li>
                    <li>Required</li>
                    <li>Not Required</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107367e120 d107367e123 ">Payment Modification Reason</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e120 ">Payment Modification Reason</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107367e123 ">
                  <p>Indicates the reason for modifying a payment. The options are:</p>
                  <ul>
                    <li>Lost</li>
                    <li>Miscounting</li>
                    <li>No Receipt</li>
                    <li>Stolen</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Save your changes.