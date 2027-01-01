---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22e88d7cecd53131905575bec9f9a3948efda2d505bc8b14773e55135faac941
title: View Producer Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_view_producer_commissions_624843.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_view_producer_commissions_624843.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e50af4840848999cc4d7f09920479dba13ed4e4b44b64d992ab9ed45013acd8
description: As commissionable events occur, services calculate commissions and generate Producer Commission records. These show agents how much they’re earning as they issue quotes and close deals, and give insight into the commissions associated with each stage of the customer journey.
products:
  - Insurance
release: "264"
---
# View Producer Commissions

As commissionable events occur, services calculate commissions and generate Producer Commission records. These show agents how much they’re earning as they issue quotes and close deals, and give insight into the commissions associated with each stage of the customer journey.

On Producer records, click the **Commissions** tab to see Producer Commission records associated with that record. On Quote and Insurance Policy records, click the **Related** tab.

You can also view Producer Commission records directly.

1. From the App Launcher, find and select **Producer Commissions**.
2. Click a producer commission **Name** to view it.
    
    You can click **New** to create a producer commission manually, but you typically don't need to since services create them automatically as commissionable events occur.
3. Review these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37187e85">
                  <p style="margin-bottom:0;">Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37187e91">
                  <p style="margin-bottom:0;">Unique identifier </p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Parent Producer Commission</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Parent name of producer hierarchy, if applicable</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Commission Schedule</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The commission schedule used to calculate the commission</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Payee Producer</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The producer who gets paid the commission </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Category of the commission (for example, Commission, Chargeback, or Bonus)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Status</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Status of the commission payment (for example, Pending, Paid, or Waived)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Source System</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">For commissions coming from an external system, the name of the system </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Source System Identifier</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">For commissions coming from an external system, a unique ID from that system</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Payment Date</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Date commission is paid</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Max Commission Amount</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Maximum commission amount</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Min Commission Amount</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Minimum commission amount</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Commission Amount</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Calculated commission amount</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Commissionable Amount</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">Amount on which commission calculation is based</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The insurance policy associated with this commission</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Insurance Policy Asset</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The insured item associated with this commission </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Insurance Policy Coverage</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The insurance policy coverage associated with this commission</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Insurance Policy Transaction</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The insurance policy transaction associated with this commission</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Processing Producer</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The producer who performed the commissionable event</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e85 ">
                  <p style="margin-bottom:0;">Producer Production Code</p>
                </td>

                <td data-label="Unique identifier" class="slds-cell-wrap" style="vertical-align:top;" headers="d37187e91 ">
                  <p style="margin-bottom:0;">The production code for the producer who performed the commissionable event</p>
                </td>

              </tr>
            </tbody>
          </table>