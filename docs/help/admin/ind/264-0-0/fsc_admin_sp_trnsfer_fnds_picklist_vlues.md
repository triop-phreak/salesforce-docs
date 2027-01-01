---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c268b1d6c578dc8c22cdbcf94197ce3080a4f6ffed399d77820a7798c04667
title: Required Picklist Values for Transfer Funds to Own Account Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_trnsfer_fnds_picklist_vlues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_trnsfer_fnds_picklist_vlues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9603f8b19105c7ec9516f52029e492070b6cceb0d05eed910b1a84a904703097
description: Review the required picklist values for the Fund Transfer Request object. Add these values to the corresponding fields to capture accurate fund transfer details.
products:
  - Financial Services
release: "264"
---
# Required Picklist Values for Transfer Funds to Own Account Service Process

Review the required picklist values for the Fund Transfer Request object. Add these values to the corresponding fields to capture accurate fund transfer details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

Use these picklist values to configure the Status, Transfer Type, Frequency, and Recurring Payment Option fields on the Fund Transfer Request object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:40%">
        <col style="width:60%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66707e74">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66707e77">picklist value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e74 ">Status</td>

          <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e77 ">
            <ul>
              <li>
                <p>Draft</p>
              </li>

              <li>
                <p>Completed</p>
              </li>

              <li>
                <p>Failed</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e74 ">Transfer Type</td>

          <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e77 ">
            <ul>
              <li>
                <p>One-Time</p>
              </li>

              <li>
                <p>Recurring</p>
              </li>

              <li>
                <p>Internal to Internal One-Time Loan Payment</p>
              </li>

              <li>
                <p>Internal to Internal One-Time Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to Internal One-Time Credit Card Payment</p>
              </li>

              <li>
                <p>Internal to External One-Time Loan Payment</p>
              </li>

              <li>
                <p>Internal to External One-Time Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to External One-Time Credit Card Payment</p>
              </li>

              <li>
                <p>External to Internal One-Time Loan Payment</p>
              </li>

              <li>
                <p>External to Internal One-Time Own Account Transfer</p>
              </li>

              <li>
                <p>External to Internal One-Time Credit Card Payment</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Duration-based Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Installment-based Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Duration-based Loan Payment</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Installment-based Loan Payment</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Duration-based Credit Card Payment</p>
              </li>

              <li>
                <p>Internal to Internal Recurring Installment-based Credit Card Payment</p>
              </li>

              <li>
                <p>Internal to External Recurring Duration-based Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to External Recurring Installment-based Own Account Transfer</p>
              </li>

              <li>
                <p>Internal to External Recurring Duration-based Loan Payment</p>
              </li>

              <li>
                <p>Internal to External Recurring Installment-based Loan Payment</p>
              </li>

              <li>
                <p>Internal to External Recurring Duration-based Credit Card Payment</p>
              </li>

              <li>
                <p>Internal to External Recurring Installment-based Credit Card Payment</p>
              </li>

              <li>
                <p>External to Internal Recurring Duration-based Own Account Transfer</p>
              </li>

              <li>
                <p>External to Internal Recurring Installment-based Own Account Transfer</p>
              </li>

              <li>
                <p>External to Internal Recurring Duration-based Loan Payment</p>
              </li>

              <li>
                <p>External to Internal Recurring Installment-based Loan Payment</p>
              </li>

              <li>
                <p>External to Internal Recurring Duration-based Credit Card Payment</p>
              </li>

              <li>
                <p>External to Internal Recurring Installment-based Credit Card Payment</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e74 ">Frequency</td>

          <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e77 ">
            <ul>
              <li>
                <p>Monthly</p>
              </li>

              <li>
                <p>Quarterly</p>
              </li>

              <li>
                <p>Half-Yearly</p>
              </li>

              <li>
                <p>Annually</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e74 ">Recurring Payment Option</td>

          <td data-label="picklist value" class="slds-cell-wrap" style="vertical-align:top;" headers="d66707e77 ">
            <ul>
              <li>
                <p>Balance from Last Statement</p>
              </li>

              <li>
                <p>Total Amount Due</p>
              </li>

              <li>
                <p>Minimum Payment</p>
              </li>

              <li>
                <p>Principal Balance</p>
              </li>

              <li>
                <p>Custom Amount</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>