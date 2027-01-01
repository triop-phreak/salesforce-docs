---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 474971c5f6eb3732f5c4ad26c4788f45b39505899701516234f56b03cc5747e6
title: Update an Account for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_update_an_account_for_energyutilities_customers_288740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_update_an_account_for_energyutilities_customers_288740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eedf7b38962bae60d492a878f7df32108481b7da25399ed063890a2302dd0912
description: Update the customer account information such as General Account details, Premises details, Billing details, and Tax details.
products:
  - Energy and Utilities
release: "264"
---
# Update an Account for Energy & Utilities Customers

Update the customer account information such as General Account details, Premises details, Billing details, and Tax details.

When a service agent receives a customer call, the agent identifies the account and starts an interaction flow to solve the customer request.

Starting from an active account, the account details, the list of contacts, billing information and addresses are shown and the agent selects the one that the customer wants to modify.

The scenario can be triggered also from a Customer Self-Service page where the customer is identified and, starting from their account, checks the detailed information and selects the one that they want to modify.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Update Account** from the Actions menu.
3. To update the General Details:
    
    - Expand the account that you want to update and change the fields as required. Click **Save**.
    - Click the **Plus Sign** if you want to add a new account details. Fill in the account details fields and click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="General Account Details Fields">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e103">
                    <p style="margin-bottom:0;">Field Name</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e109">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Account Name</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Customer account name.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Enter New Parent Account Name</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Type in the first few letters of the parent account that you want to add, and click the search icon on the <strong class="uicontrol">Select new Parent Account</strong> field. This field is only displayed for the Business accounts.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Select new Parent Account</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Lookup for the existing account with which you want to associate the new account and select from the dispalyed. This field is only displayed for the Business accounts.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Customer Class</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p>Customer type associated with the account:</p>
                    <ul>
                      <li>
                        <p>Residential</p>
                      </li>

                      <li>
                        <p>S&amp;M</p>
                      </li>

                      <li>
                        <p>C&amp;I</p>
                      </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Industry</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Primary business type of the account holder.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Phone</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Phone number associated with the account.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">Website</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Customer website.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e103 ">
                    <p style="margin-bottom:0;">( Required) Primary Contact</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e109 ">
                    <p style="margin-bottom:0;">Each account must be associated with an existing contact. If you want to add or update the primary contact, type in the first few letters of the contact and select the appropriate one from the list displayed. This field is only displayed for the Business and Consumer accounts.</p>
                  </td>

                </tr>
              </tbody>
            </table>
4. To update the Premises Details:
    
    - Expand the specific premise that you want to update and change the fields as required. Click **Save**.
    - Click the **Plus Sign** if you want to add a new premises details. Fill in the premises details fields and click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Premises Details Fields">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e313">
                    <p style="margin-bottom:0;">Field Name</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e319">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e313 ">
                    <p style="margin-bottom:0;">Enter New Premises</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e319 ">
                    <p style="margin-bottom:0;">Type in the first few letters of the premises that you want to add to the account, and click the search icon on the <strong class="uicontrol">Select New Premises</strong> field. This field is only displayed for the Service and Consumer accounts.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e313 ">
                    <p style="margin-bottom:0;">Select New Premises</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e319 ">
                    <p style="margin-bottom:0;">Lookup for the existing premises to which you want to link the new account and select from the displayed list. This field is only displayed for the Service and Consumer accounts.</p>
                  </td>

                </tr>
              </tbody>
            </table>
5. To update the Bill Details:
    
    - Expand the billing details that you want to update and change the fields as required.
    - Click the **Plus Sign** if you want to add new billing details. Fill in the bill details fields and click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Bill Details Fields">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e408">
                    <p style="margin-bottom:0;">Field Name</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e414">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Billing Email Address</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p style="margin-bottom:0;">Primary email address to which the customer wants the electronic billing statement to be sent.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Billing Cycle</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p style="margin-bottom:0;">Type of billing cycle.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Delivery Method</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p>Method used for delivering the billing statement:</p>
                    <ul>
                      <li>
                        <p>Paper billing</p>
                      </li>

                      <li>
                        <p>Electronic Statement online</p>
                      </li>

                      <li>
                        <p>eMail</p>
                      </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Billing Frequency</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p>Frequency of the Billing cycle:</p>
                    <ul>
                      <li>
                        <p>Monthly</p>
                      </li>

                      <li>
                        <p>Bimonthly</p>
                      </li>

                      <li>
                        <p>Quarterly</p>
                      </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Bill Format</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p style="margin-bottom:0;">A summary or detailed bill.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e408 ">
                    <p style="margin-bottom:0;">Shipping Address</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e414 ">
                    <p style="margin-bottom:0;">Shipping address of the customer.</p>
                  </td>

                </tr>
              </tbody>
            </table>
6. To update the Tax Details:
    
    - Expand the tax details that you want to update and change the fields as required.
    - Click the **Plus Sign** if you want to add new tax details. Fill in the tax details fields and click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Tax Details Fields">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e604">
                    <p style="margin-bottom:0;">Field Name</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45409e610">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e604 ">
                    <p style="margin-bottom:0;">Tax Exemption Type</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e610 ">
                    <p>Customer Exemption type:</p>
                    <ul>
                      <li>
                        <p>Exempt</p>
                      </li>

                      <li>
                        <p>Non-exempt</p>
                      </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e604 ">
                    <p style="margin-bottom:0;">Exemption Percentage</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e610 ">
                    <p style="margin-bottom:0;">Percentage of tax exemption allowed for the customer during tax calculation.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e604 ">
                    <p style="margin-bottom:0;">Tax Exemption Start and End Date</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45409e610 ">
                    <p style="margin-bottom:0;">Specifies the start and End date for Tax exemption.</p>
                  </td>

                </tr>
              </tbody>
            </table>
7. Click **Submit**.
8. Click **Finish**.

The customer account is updated with the new details.

## Update the Account Shipping Address for Energy & Utilities Customers

You can update the shipping address associated with an account based on the customer's request.

A customer calls the call center to update their address information. The CSR identifies the account in the console and starts an interaction flow (using the related button or action). Starting from an active account, the list of addresses is shown and the CSR agent selects the one that the customer wants to modify.

The addresses are:

- Shipping Address: the address information present on the business account.
- Billing Address: the billing addresses information stored on all the billing accounts in the business account hierarchy (business account as a parent).
- Mailing Address: the mailing addresses information stored on all the contacts in the business account hierarchy (business account as AccountID).

The scenario can be triggered also from a Customer Self-Service page where the customer is identified and, starting from the Account, checks the list of Addresses and selects the one that they want to modify.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Update Account Shipping Address** from the Actions menu.
3. Update the address fields as required.
4. Click **Submit**.
5. Click **Finish**.

The shipping address of the customer is updated.