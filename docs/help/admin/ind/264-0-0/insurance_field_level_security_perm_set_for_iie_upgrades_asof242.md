---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c228fc38860efc5e6bee128e6d6c3a95484e109f7f894e5a5289fb2c652d4d
title: Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Upgrades
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_field_level_security_perm_set_for_iie_upgrades_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_field_level_security_perm_set_for_iie_upgrades_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39297bf912fbf35504db43c791d20ae19957afa68346239bd4ea691d4854bc3c
description: Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.
products:
  - Insurance
release: "264"
---
# Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Upgrades

Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.

This task is optional and should only be completed if you use the Insurance Industries Extension managed package.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

This step is for upgrading Insurance Industries Extension users only. If you're installing the Insurance Industries Extension managed package for the first time, see [Field-Level Security Permission Set for Insurance Industries Extension Objects and Fields in Installations](https://help.salesforce.com/s/articleView?id=ind.insurance_field_level_security_perm_set_iie_installs_asof242.htm&release=264.0.0&type=5 "Provide your users with access to Insurance Industries Extension objects and fields by creating a permission set.").

Add Insurance Industries Extension specific objects and fields to a permission set, then assign that permission set to users. Use these steps to add access to all of the objects and fields listed in the table below to a permission set.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80763e122">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80763e125">Field</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policies</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Original Effective Date</li>

                    <li>Original Expiration Date</li>

                    <li>Original Policy</li>

                    <li>Paid to Date</li>

                    <li>Policy Term</li>

                    <li>Premium Calculation Method</li>

                    <li>Premium Payment Type</li>

                    <li>Reference Policy Number</li>

                    <li>Standard Fee</li>

                    <li>Standard Premium</li>

                    <li>Standard Tax</li>

                    <li>Sum Insured</li>

                    <li>Term Fee</li>

                    <li>Term Premium</li>

                    <li>Term Tax</li>

                    <li>Total Standard Amount</li>

                    <li>Total Sum Insured</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Assets</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Asset Name</li>

                    <li>Primary Policy Participant</li>

                    <li>Related Insurance Policy Asset</li>

                    <li>Standard Fee</li>

                    <li>Standard Premium</li>

                    <li>Standard Tax</li>

                    <li>Term Fee</li>

                    <li>Term Premium</li>

                    <li>Term Tax</li>

                    <li>Total Standard Amount</li>

                    <li>Total Term Amount</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Coverages</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Insurance Policy Participant</li>

                    <li>Standard Fee</li>

                    <li>Standard Premium</li>

                    <li>Standard Tax</li>

                    <li>Term Fee</li>

                    <li>Term Premium</li>

                    <li>Term Tax</li>

                    <li>Total Standard Amount</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Member Assets</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Insurance Policy</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Participants</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Policyholder</li>

                    <li>Standard Fee</li>

                    <li>Standard Premium</li>

                    <li>Standard Tax</li>

                    <li>Term Fee</li>

                    <li>Term Premium</li>

                    <li>Term Tax</li>

                    <li>Total Standard Amount</li>

                    <li>Total Term Amount</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Surcharges</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Insurance Policy</li>

                    <li>Insurance Policy Asset</li>

                    <li>Insurance Policy Coverage</li>

                    <li>Insurance Policy Participant</li>

                    <li>Insurance Policy Transaction</li>

                    <li>Name</li>

                    <li>Refundable</li>

                    <li>Source System</li>

                    <li>Source System Identifier</li>

                    <li>Surcharge Amount</li>

                    <li>Surcharged Item</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">
                  <p>Insurance Policy Terms </p>
                  <p style="margin-bottom:0;">(User only need Read access to these fields. Verify that users have this access in Spring ’22 and later versions.) </p>
                </td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Term Duration Value</li>

                    <li>Term Duration Unit of Measurement</li>

                    <li>Term Duration Value</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Insurance Policy Transactions</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Insurance Policy</li>

                    <li>Insurance Policy Version</li>

                    <li>Name</li>

                    <li>Parent Transaction</li>

                    <li>Tax Amount</li>

                    <li>Total Amount</li>

                    <li>Transaction Date</li>

                    <li>Transaction Effective Date</li>

                    <li>Transaction Fee</li>

                    <li>Transaction Number</li>

                    <li>Transaction Tax</li>

                    <li>Transaction Type</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e122 ">Producer Commissions</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80763e125 ">
                  <ul>
                    <li>Commission Amount</li>

                    <li>Commissionable Amount</li>

                    <li>Insurance Policy</li>

                    <li>Insurance Policy Asset</li>

                    <li>Insurance Policy Coverage</li>

                    <li>Insurance Policy Transaction</li>

                    <li>Name</li>

                    <li>Payment Date</li>

                    <li>Producer Production Code</li>

                    <li>Source System</li>

                    <li>Source System Identifier</li>

                    <li>Status</li>

                    <li>Type</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Edit**.
8. In **Object Permissions** enable **Read**, **Create**, **Edit** , and **Delete**.
9. In **Field Permissions**, enable **Read Access** and **Edit Access** for the appropriate fields.
10. Click **Save**.

You can now assign this permission set to your users.

Decide which users need access to these objects and fields, then assign the permission set to a [single user](https://help.salesforce.com/articleview?id=platform.perm_sets_assigning.htm&type=5), or [multiple users](https://help.salesforce.com/articleview?id=platform.perm_sets_mass_assign.htm&type=5).