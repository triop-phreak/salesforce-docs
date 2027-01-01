---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f124bf841e1e1d135c916a706cf19d9c58538360e341efd545728945bcff713
title: Send Level 2 and Level 3 Payment Data Through Your Payment Gateways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_send_l2_l3_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_send_l2_l3_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351592ab897bff97376202559f53bba716f9a3b69c81a78bb954fb63ff265e81
description: Level 2 and Level 3 processing data are the additional line-item and transaction-level details passed during credit card authorization. Use Level 2 and Level 3 data mainly for business-to-business and business-to-government corporate card transactions to lower fraud risk and get richer reporting. When Level 2 and Level 3 data support is enabled, Billing automatically includes additional transaction data in payment requests that you send through native and third-party payment gateways.
products:
  - Revenue Cloud
release: "264"
---
# Send Level 2 and Level 3 Payment Data Through Your Payment Gateways

Level 2 and Level 3 processing data are the additional line-item and transaction-level details passed during credit card authorization. Use Level 2 and Level 3 data mainly for business-to-business and business-to-government corporate card transactions to lower fraud risk and get richer reporting. When Level 2 and Level 3 data support is enabled, Billing automatically includes additional transaction data in payment requests that you send through native and third-party payment gateways.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207237e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207237e75 ">To send Level 2 and Level 3 data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207237e75 ">
              <p>Payment Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Payment Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Billing sends Level 2 and Level 3 data automatically to native payment gateways, such as Stripe and Adyen. Billing populates the Level 2 and Level 3 fields from the invoice and invoice lines with a fixed mapping.

- Quantity, unit price, and line amount are derived from the invoice line.
- Ship-from postal code, that’s part of Level 2 data, is derived from the postal code of the invoice’s legal entity.

For third-party payment gateways, Billing sends Level 2 and Level 3 data through Apex adapter classes. You can customize the adapter classes to map additional fields to send data beyond the standard set. For more information, see the [Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_SaleRequest.htm).

## Supported Level 2 and Level 3 Fields

In payment transactions, Level 1 data includes basic information such as transaction amount, currency ISO code, and merchant account name.

Level 2 data includes Level 1 data and this information.

 
| LEVEL 2 FIELDS | DEFAULT VALUE |
| --- | --- |
| DiscountAmount | 0 |
| DutyAmount | 0 |
| ReferenceId |   |
| SalesTaxAmount |   |
| ShipFromZip |   |
| ShippingAmount |   |
| ShipToCountry |   |
| ShipToZip |   |
| TotalTaxAmount | 0 |

Level 3 data includes Level 2 data and these detailed line items.

 
| LEVEL 3 FIELDS | DEFAULT VALUE |
| --- | --- |
| CommodityCode |   |
| Description |   |
| Discount | 0 |
| DiscountIndicator | false |
| GrossNetIndicator | "N" |
| LineItemTotal |   |
| Quantity |   |
| Sku |   |
| TaxAmount |   |
| TaxRate |   |
| Uom (unit of measure) |   |
| UnitPrice |   |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For Stripe, Billing includes Level 3 line data for invoices with up to 200 lines. For an invoice with more than 200 lines, the payment still processes, but Billing sends only Level 2 data and omits the Level 3 line data. Adyen has no such line limit.

- **[Process a Payment That Includes Level 2 and Level 3 Data](https://help.salesforce.com/s/articleView?id=ind.billing_send_l2_l3_data_process.htm&release=264.0.0&type=5)**  
    Send a payment through a native or third-party payment gateways with enhanced data attached, and verify the Level 2 and Level 3 fields in the payment gateway logs.