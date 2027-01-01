---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 129b8561acb4b43be4370ed5f1e8dd6ee55c5562bbe31dc449b6b3b7b8eccf8a
title: Voucher Design and Strategies in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_vouchers_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4da087f4503973671a7b040bb3004d47b617b7b1688fe785a37a28e19d46854e
description: Learn about the different types of vouchers, the ways in which you can design vouchers, and how vouchers are issued.
products:
  - Loyalty Management
release: "264"
---
# Voucher Design and Strategies in Loyalty Management

Learn about the different types of vouchers, the ways in which you can design vouchers, and how vouchers are issued.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Voucher Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e77">Voucher Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e80">How It Works</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e83">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e77 ">Fixed Value</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e80 ">Offer customers and loyalty program members a fixed amount of discount on their next
              purchase. The discount can be either on a complete order or a specific product.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e83 ">
              <ul>
                <li>Get US $10 off on your next order</li>

                <li>Get US $25 off on Cloud Kicks shoes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e77 ">Discount Percentage</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e80 ">Offer customers and loyalty program members a percentage discount on their order or on
              the price of a specific product.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e83 ">
              <ul>
                <li>Get 10% off on your next order</li>

                <li>Get 25% off on Cloud Kicks shoes</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Voucher Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e77 ">Free Product or Service</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e80 ">Offers customers a free product or service in exchange for the voucher.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e83 ">
              <ul>
                <li>Get a free pair of socks</li>

                <li>Get a free spa</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Voucher Design Options

 
| Business Requirement | How to Achieve It |
| --- | --- |
| Voucher recipients can't redeem vouchers after a specific date or time | Issue vouchers that expire on a fixed date or date time. |
| Voucher recipients can't redeem vouchers a specific period after the voucher is issued | Issue vouchers that expire after a fixed period of days or minutes. |
| Voucher recipients can redeem the voucher to get a partner product or service | Issue vouchers that are associated with partners. |
| Voucher recipients must use their unique voucher code to redeem their voucher | Turn on the setting that automatically generates a unique code for each issued voucher. |

## Voucher Recipients and Distribution Strategy

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e243">Recipient</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e246">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e249">How To Achieve It</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipient" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e243 ">Customers of the company</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e246 ">Issue vouchers to contacts as part of an automated process set up by the admin</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e249 ">Use the Issue Voucher action in a flow</td>

          </tr>
          <tr class="">
            <td data-label="Recipient" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d71427e243 ">Members of the loyalty program</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e246 ">Issue vouchers to members as part of an automated process set up by the admin</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e249 ">Use the Issue Voucher action in a flow</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e246 ">Issue vouchers to members as part of an automated process set up specifically for a
              loyalty program by the program manager</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e249 ">Issue Voucher action in a loyalty process rule</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e246 ">Issue vouchers to members instantly as a resolution for customer cases or to resolve a
              dispute</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e249 ">Issue Voucher quick action</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e246 ">Issue vouchers to members as part of a promotion</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e249 ">Issue Voucher reward type on the Quick Promotion guided setup</td>

          </tr>
        </tbody>
      </table>

## Voucher Validity

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e328">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71427e331">How It Works</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e328 ">Voucher recipients can redeem vouchers as soon as they’re issued.</td>

            <td data-label="How It Works" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71427e331 ">
              <p>The voucher definition that's used to issue a voucher consists of an
                effective date. If the date on which a voucher is issued is before the effective date of the
                voucher definition then the voucher's effective date is the same as the voucher definition's
                effective date. If the date on which a voucher is issued is after the effective date of the
                voucher definition then the voucher's effective date is the same as the current date.</p>
              <p style="margin-bottom:0;">When
                issuing a voucher, you can change the effective date of the voucher based on your
                requirement.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e328 ">Voucher is redeemable starting vouchers from a specific date.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e328 ">Voucher recipients must not be able to redeem vouchers after they’ve expired </td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d71427e331 ">Loyalty Management removes expiring unused vouchers that are past their expiration
              date with an automated process behind the scene.</td>

          </tr>
        </tbody>
      </table>