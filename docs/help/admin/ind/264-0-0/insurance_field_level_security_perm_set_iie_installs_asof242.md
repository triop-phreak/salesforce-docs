---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1420018bb7a4469e29bf3085dd175366b5e00c0f81bcd83c7cbe7e9c632f7c4
title: Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Installations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_field_level_security_perm_set_iie_installs_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_field_level_security_perm_set_iie_installs_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e4da6257a3d7736e70c72f97ed99af658eb6a88011a27a00d027305f92db6dd
description: Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.
products:
  - Insurance
release: "264"
---
# Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Installations

Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.

This task is optional and should only be completed if you use the Insurance Industries Extension managed package.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

This step is for new Insurance Industries Extension users only. If you already use the Insurance Industries Extension, see [Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Upgrades](https://help.salesforce.com/s/articleView?id=ind.insurance_field_level_security_perm_set_for_iie_upgrades_asof242.htm&release=264.0.0&type=5 "Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.").

You must add Insurance Industries Extension specific objects and fields to a permission set, then assign that permission set to users. Use these steps to add access to all of the objects and fields listed in the table below to a permission set.

1. From Setup, enter Permission Sets into the **Quick Find** box, then select **Permission Sets**.
2. Click **New**.
3. Enter a **Name** and **API Name** for your permission set.
4. Click **Save**.
5. Ins the **Apps** section, click **Object Settings**.
6. Click the object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191768e125">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191768e131">
                  <p style="margin-bottom:0;">Fields</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">Insurance Payment Schedule Entry Details</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>Currency</li>

                    <li>
                      <p>Entry Name</p>
                    </li>

                    <li>
                      <p>Entry Number</p>
                    </li>

                    <li>
                      <p>Fee Amount</p>
                    </li>

                    <li>
                      <p>Insurance Payment Schedule Entry </p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Insurance Policy Coverage</p>
                    </li>

                    <li>
                      <p>Insurance Policy Participant</p>
                    </li>

                    <li>
                      <p>Premium Amount</p>
                    </li>

                    <li>
                      <p>Tax Amount</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policies</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Active</p>
                    </li>

                    <li>
                      <p>Audit Term</p>
                    </li>

                    <li>
                      <p>Billing Carrier Account</p>
                    </li>

                    <li>
                      <p>Cancellation Date</p>
                    </li>

                    <li>
                      <p>Cancellation Reason</p>
                    </li>

                    <li>
                      <p>Cancellation Reason Type</p>
                    </li>

                    <li>
                      <p>Cash Surrender Value</p>
                    </li>

                    <li>
                      <p>Change Subtype</p>
                    </li>

                    <li>
                      <p>Change Type</p>
                    </li>

                    <li>
                      <p>Contract Group Plan</p>
                    </li>

                    <li>
                      <p>Currency ISO Code</p>
                    </li>

                    <li>
                      <p>Current Due Amount</p>
                    </li>

                    <li>
                      <p>Date Renewed</p>
                    </li>

                    <li>
                      <p>Discount</p>
                    </li>

                    <li>
                      <p>Effective Date</p>
                    </li>

                    <li>
                      <p>Eligible for Loan</p>
                    </li>

                    <li>
                      <p>Employer Contribution</p>
                    </li>

                    <li>
                      <p>Expiration Date</p>
                    </li>

                    <li>
                      <p>Final Renewal Date</p>
                    </li>

                    <li>
                      <p>Gross Written Premium</p>
                    </li>

                    <li>
                      <p>Has Any Auto Coverage</p>
                    </li>

                    <li>
                      <p>Intermediary Account</p>
                    </li>

                    <li>
                      <p>Monthly Premium</p>
                    </li>

                    <li>
                      <p>Name Insured</p>
                    </li>

                    <li>
                      <p>Original Effective Date</p>
                    </li>

                    <li>
                      <p>Original Expiration Date</p>
                    </li>

                    <li>
                      <p>Original Policy</p>
                    </li>

                    <li>
                      <p>Owner Name</p>
                    </li>

                    <li>
                      <p>Paid To Date</p>
                    </li>

                    <li>
                      <p>Parent Policy</p>
                    </li>

                    <li>
                      <p>Past Due Amount</p>
                    </li>

                    <li>
                      <p>Payment Due Date</p>
                    </li>

                    <li>
                      <p>Plan</p>
                    </li>

                    <li>
                      <p>Plan Tier</p>
                    </li>

                    <li>
                      <p>Plan Type</p>
                    </li>

                    <li>
                      <p>Policy Description</p>
                    </li>

                    <li>
                      <p>Policy Edit Locked</p>
                    </li>

                    <li>
                      <p>Policy Name</p>
                    </li>

                    <li>
                      <p>Policy Number</p>
                    </li>

                    <li>
                      <p>Policy Paid To Date</p>
                    </li>

                    <li>
                      <p>Policy Term</p>
                    </li>

                    <li>
                      <p>Policy Type</p>
                    </li>

                    <li>
                      <p>Premium Amount</p>
                    </li>

                    <li>
                      <p>Premium Calculation Method</p>
                    </li>

                    <li>
                      <p>Premium Frequency</p>
                    </li>

                    <li>
                      <p>Premium Payment Type</p>
                    </li>

                    <li>
                      <p>Previous Premium</p>
                    </li>

                    <li>
                      <p>Previous Renewal Date</p>
                    </li>

                    <li>
                      <p>Prior Policy</p>
                    </li>

                    <li>
                      <p>Producer</p>
                    </li>

                    <li>
                      <p>Product</p>
                    </li>

                    <li>
                      <p>Rating Date</p>
                    </li>

                    <li>
                      <p>Reference Policy Number</p>
                    </li>

                    <li>
                      <p>Renewal Channel</p>
                    </li>

                    <li>
                      <p>Renewal Date</p>
                    </li>

                    <li>
                      <p>Renewed From Policy</p>
                    </li>

                    <li>
                      <p>Renewed Policy</p>
                    </li>

                    <li>
                      <p>Sale Date</p>
                    </li>

                    <li>
                      <p>Servicing Officer</p>
                    </li>

                    <li>
                      <p>Source Opportunity</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                    <li>
                      <p>Standard Fee</p>
                    </li>

                    <li>
                      <p>Standard Premium</p>
                    </li>

                    <li>
                      <p>Standard Tax</p>
                    </li>

                    <li>
                      <p>Status</p>
                    </li>

                    <li>
                      <p>Substatus</p>
                    </li>

                    <li>
                      <p>Sum Insured</p>
                    </li>

                    <li>
                      <p>Taxes and Surcharges</p>
                    </li>

                    <li>
                      <p>Term Fee</p>
                    </li>

                    <li>
                      <p>Term Premium</p>
                    </li>

                    <li>
                      <p>Term Tax</p>
                    </li>

                    <li>
                      <p>Total Amount</p>
                    </li>

                    <li>
                      <p>Total Amount for Term</p>
                    </li>

                    <li>
                      <p>Total Commission</p>
                    </li>

                    <li>
                      <p>Total Commission Amount</p>
                    </li>

                    <li>
                      <p>Total Fee Amount</p>
                    </li>

                    <li>
                      <p>Total Fee for Term</p>
                    </li>

                    <li>
                      <p>Total Premium for Term</p>
                    </li>

                    <li>
                      <p>Total Standard Amount</p>
                    </li>

                    <li>
                      <p>Total Sum Insured</p>
                    </li>

                    <li>
                      <p>Total Tax Amount</p>
                    </li>

                    <li>
                      <p>Total Tax and Fee Amount</p>
                    </li>

                    <li>
                      <p>Total Tax for Term</p>
                    </li>

                    <li>
                      <p>Total Term Fee Amount</p>
                    </li>

                    <li>
                      <p>Total Term Premium Amount</p>
                    </li>

                    <li>
                      <p>Total Term Tax Amount</p>
                    </li>

                    <li>
                      <p>Underwriting Entity</p>
                    </li>

                    <li>
                      <p>Universal Policy Number</p>
                    </li>

                    <li>
                      <p>Writing Carrier Account</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Assets</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Active</p>
                    </li>

                    <li>
                      <p>Asset Code</p>
                    </li>

                    <li>
                      <p>Asset Name</p>
                    </li>

                    <li>
                      <p>Customer Property</p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Owner Name</p>
                    </li>

                    <li>
                      <p>Primary Policy Participant</p>
                    </li>

                    <li>
                      <p>Related Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                    <li>
                      <p>Standard Fee</p>
                    </li>

                    <li>
                      <p>Standard Premium</p>
                    </li>

                    <li>
                      <p>Standard Tax</p>
                    </li>

                    <li>
                      <p>Term Fee</p>
                    </li>

                    <li>
                      <p>Term Premium</p>
                    </li>

                    <li>
                      <p>Term Tax</p>
                    </li>

                    <li>
                      <p>Total Standard Amount</p>
                    </li>

                    <li>
                      <p>Total Term Amount</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Coverages</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Benefit Payment Frequency</p>
                    </li>

                    <li>
                      <p>Category</p>
                    </li>

                    <li>
                      <p>Category Code</p>
                    </li>

                    <li>
                      <p>Category Group</p>
                    </li>

                    <li>
                      <p>Category Group Type</p>
                    </li>

                    <li>
                      <p>Contract Group Plan</p>
                    </li>

                    <li>
                      <p>Coverage Code</p>
                    </li>

                    <li>
                      <p>Coverage Name</p>
                    </li>

                    <li>
                      <p>Currency ISO Code</p>
                    </li>

                    <li>
                      <p>Death Benefit Option Type</p>
                    </li>

                    <li>
                      <p>Deductible Amount</p>
                    </li>

                    <li>
                      <p>Description</p>
                    </li>

                    <li>
                      <p>Discount</p>
                    </li>

                    <li>
                      <p>Effective Date</p>
                    </li>

                    <li>
                      <p>Expiration Date</p>
                    </li>

                    <li>
                      <p>Fee Amount</p>
                    </li>

                    <li>
                      <p>Income Option Type</p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Insurance Policy Participant</p>
                    </li>

                    <li>
                      <p>Limit Amount</p>
                    </li>

                    <li>
                      <p>Limit Date</p>
                    </li>

                    <li>
                      <p>Limit Percentage</p>
                    </li>

                    <li>
                      <p>Limit Range</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Premium Amount</p>
                    </li>

                    <li>
                      <p>Source system</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                    <li>
                      <p>Standard Fee</p>
                    </li>

                    <li>
                      <p>Standard Premium</p>
                    </li>

                    <li>
                      <p>Standard Tax</p>
                    </li>

                    <li>
                      <p>Term Fee</p>
                    </li>

                    <li>
                      <p>Term Premium</p>
                    </li>

                    <li>
                      <p>Term Tax</p>
                    </li>

                    <li>
                      <p>Total Standard Amount</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Member Assets</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Insurance Policy Id</p>
                    </li>

                    <li>
                      <p>Insurance Policy Participant</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Participants</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Active Participant</p>
                    </li>

                    <li>
                      <p>Beneficiary Share Percentage</p>
                    </li>

                    <li>
                      <p>Effective Date</p>
                    </li>

                    <li>
                      <p>Expiration Date</p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Legal Guardian</p>
                    </li>

                    <li>
                      <p>Minor Beneficiary</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Participant Code</p>
                    </li>

                    <li>
                      <p>Policyholder</p>
                    </li>

                    <li>
                      <p>Primary Participant Account</p>
                    </li>

                    <li>
                      <p>Primary Participant Contact</p>
                    </li>

                    <li>
                      <p>Related Participant Account</p>
                    </li>

                    <li>
                      <p>Related Participant Contact</p>
                    </li>

                    <li>
                      <p>Relationship to Insured</p>
                    </li>

                    <li>
                      <p>Role</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System ID</p>
                    </li>

                    <li>
                      <p>Standard Fee</p>
                    </li>

                    <li>
                      <p>Standard Premium</p>
                    </li>

                    <li>
                      <p>Standard Tax</p>
                    </li>

                    <li>
                      <p>Term Fee</p>
                    </li>

                    <li>
                      <p>Term Premium</p>
                    </li>

                    <li>
                      <p>Term Tax</p>
                    </li>

                    <li>
                      <p>Total Standard Amount</p>
                    </li>

                    <li>
                      <p>Total Term Amount</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">Insurance Policy Payment Schedule</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>Currency</li>

                    <li>
                      <p>Entry Number</p>
                    </li>

                    <li>
                      <p>Fee Amount</p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Transaction </p>
                    </li>

                    <li>
                      <p>Is Paid</p>
                    </li>

                    <li>
                      <p>Premium Amount</p>
                    </li>

                    <li>
                      <p>Schedule Date</p>
                    </li>

                    <li>
                      <p>Status</p>
                    </li>

                    <li>
                      <p>Tax Amount</p>
                    </li>

                    <li>
                      <p>Total Amount</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Surcharges</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Insurance Policy Coverage</p>
                    </li>

                    <li>
                      <p>Insurance Policy Participant</p>
                    </li>

                    <li>
                      <p>Insurance Policy Transaction</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Refundable</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                    <li>
                      <p>Surcharge Amount</p>
                    </li>

                    <li>
                      <p>Surcharged Item</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Insurance Policy Transactions</p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Version</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Parent Transaction</p>
                    </li>

                    <li>
                      <p>Status</p>
                    </li>

                    <li>
                      <p>Total Transaction Amount</p>
                    </li>

                    <li>
                      <p>Transaction Amount</p>
                    </li>

                    <li>
                      <p>Transaction Effective Date</p>
                    </li>

                    <li>
                      <p>Transaction Fee</p>
                    </li>

                    <li>
                      <p>Transaction Number</p>
                    </li>

                    <li>
                      <p>Transaction Posted Date</p>
                    </li>

                    <li>
                      <p>Transaction Tax</p>
                    </li>

                    <li>
                      <p>Type</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">Insurance Policy Transaction Details</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>Commission</li>

                    <li>
                      <p>Fee</p>
                    </li>

                    <li>
                      <p>Insurance Policy Transaction</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Premium</p>
                    </li>

                    <li>
                      <p>Reference Object</p>
                    </li>

                    <li>
                      <p>Tax</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e125 ">
                  <p style="margin-bottom:0;">Producer Commissions </p>
                </td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d191768e131 ">
                  <ul>
                    <li>
                      <p>Commission Amount</p>
                    </li>

                    <li>
                      <p>Commission Schedule</p>
                    </li>

                    <li>
                      <p>Commissionable Amount</p>
                    </li>

                    <li>
                      <p>Insurance Policy</p>
                    </li>

                    <li>
                      <p>Insurance Policy Asset</p>
                    </li>

                    <li>
                      <p>Insurance Policy Coverage</p>
                    </li>

                    <li>
                      <p>Insurance Policy Transaction</p>
                    </li>

                    <li>
                      <p>Max Commission Amount</p>
                    </li>

                    <li>
                      <p>Min Commission Amount</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>Owner Name</p>
                    </li>

                    <li>
                      <p>Parent Producer Commission</p>
                    </li>

                    <li>
                      <p>Payee Producer</p>
                    </li>

                    <li>
                      <p>Payment Date</p>
                    </li>

                    <li>
                      <p>Processing Producer</p>
                    </li>

                    <li>
                      <p>Producer Production Code</p>
                    </li>

                    <li>
                      <p>Source System</p>
                    </li>

                    <li>
                      <p>Source System Identifier</p>
                    </li>

                    <li>
                      <p>Status</p>
                    </li>

                    <li>
                      <p>Type</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Edit**.
8. In **Object Permissions** enable **Read**, **Create**, and **Edit**.
9. In **Field Permissions**, enable **Read Access** and **Edit Access** for the appropriate fields.
10. Click **Save**.

You can now assign this permission set to your users.

Decide which users need access to these objects and fields, then assign the permission set to a [single user](https://help.salesforce.com/articleview?id=platform.perm_sets_assigning.htm&type=5), or [multiple users](https://help.salesforce.com/articleview?id=platform.perm_sets_mass_assign.htm&type=5).