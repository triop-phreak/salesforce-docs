---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829def46e996524281169d70fcac953860cb19100ef0d16a5da171bf70cef8cc
title: Receipt Tax Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_tax.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_tax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e4d7419dcf111f96e409a87eb80fdf731ce95dd0dbae0bf5d7ad5371d1a84a7
description: Understand the print and email tags for the tax component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Tax Component Tags

Understand the print and email tags for the tax component of Point of Sale receipts and see the templates they are included in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Print Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Email Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Applicable Email Templates</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">- </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_amount}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_amount_placeholder_start} and
                {tax_amount_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax total of the transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tax_total}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Share Quote</li>

                <li>Share Payment Link (10.1.1)</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_name}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_name_placeholder_start} and
                {tax_name_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax breakout name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_breakout_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax breakout amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_breakout_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order tax breakout description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tax_breakout_description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax exemption</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exemption</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax exemption amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exempt_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tax_exemption_amount}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax exemption currency sign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tax_exemption_amount_sign}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax rate amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_rate_amount}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_rate_placeholder_start} and
                {tax_rate_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax rate name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_rate_name}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_rate_placeholder_start} and
                {tax_rate_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax rate subtotal (only for VAT tax country)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_rate_subtotal}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_rate_placeholder_start} and
                {tax_rate_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax rate total (only for VAT tax country)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_rate_total}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_rate_placeholder_start} and
                {tax_rate_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax rate value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{tax_rate_value}</p>
              <p style="margin-bottom:0;">Must be configured between {tax_rate_placeholder_start} and
                {tax_rate_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax exemption name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exempt_receipt_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tax_exemption_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax exemption total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tax_exemption_total}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax exempt card number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exempt_card_number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax except customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exempt_customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax exempt notes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_tax_exempt_notes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total tax amount for all VAT rates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_tax_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_tax_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT percent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_tax_percent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT rate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vatrate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Post-VAT subtotal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_post_vat_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Pre-VAT subtotal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_pre_vat_subtotal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product VAT tax name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_vat_tax_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax amount for a particular VAT rate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_lineitem_tax_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT tax name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_tax_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT total with a pre-tax subtotal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_total_pre_tax_subtotal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT total with tax</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_total_tax</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">VAT tax rate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_vat_tax_rate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order VAT tax amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_vat_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product line-level tax breakout name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_tax_breakout_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_tax_breakup_name}</p>
              <p style="margin-bottom:0;">Must be configured between {product_tax_breakup_placeholder_start} and
                {product_tax_breakup_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product line-level tax breakout amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_tax_breakout_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{product_tax_breakup_amount}</p>
              <p style="margin-bottom:0;">Must be configured between {product_tax_breakup_placeholder_start} and
                {product_tax_breakup_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>