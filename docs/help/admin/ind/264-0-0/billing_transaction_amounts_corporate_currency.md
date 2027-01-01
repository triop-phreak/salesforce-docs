---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7359d7239d2b3b486c41e11caf5e05924251d30f341b498939ae2e3fed94adb
title: Capture Transaction Amounts in Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_transaction_amounts_corporate_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_transaction_amounts_corporate_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 550e5235f9b33693abc65e74645effccd3a3bdcfc68e803f4c927b3b9448a852
description: Manage multi-currency billing transactions by viewing amounts in transactional currency, functional currency, and corporate currency.
products:
  - Revenue Cloud
release: "264"
---
# Capture Transaction Amounts in Multiple Currencies

Manage multi-currency billing transactions by viewing amounts in transactional currency, functional currency, and corporate currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with
            Revenue Cloud</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The feature is available for the Invoice and Credit memo records, and their related
              records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing
                license</a>. </p>
            <p style="margin-bottom:0;">This feature is available for the Payment, Refund, and Debit Memo records,
              and their related records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account
              executive for more information.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Types of Currencies in Billing

In Salesforce org where multiple currencies are enabled, billing transactions are captured in these currencies.

Corporate Currency

The currency in which the organization's corporate headquarters reports revenue. For Salesforce orgs where multiple currencies are enabled, corporate currency serves as the basis for all currency conversion rates. See [Manage Information About Your Company](https://help.salesforce.com/s/articleView?id=xcloud.company_information_fields.htm&language=en_US), [Set Your Corporate Currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_corporate.htm&language=en_US), and [Edit Conversion Rates](https://help.salesforce.com/s/articleView?id=xcloud.editing_conversion_rates.htm&language=en_US).

Functional Currency

The currency of the Legal Entity record associated with a transaction record.

Transaction Currency

The currency in which the transaction takes place.

## Process Overview

After your Billing admin [turns on Store Transaction Amounts in Corporate and Functional Currencies](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&language=en_US), the transaction amounts are automatically captured in corporate and functional currencies. The transaction amounts are converted based on the advanced currency management conversion rate on the day the transaction or one of its related records is posted, or processed.

Users with the Account Receivables Admin permission set can update the corporate and the functional currency conversion rate fields on the billing transaction record. They can also update the Functional Currency ISO Code field to match it with the currency of the transaction's legal entity

## Transaction Amount Conversion Details

The transaction amounts that appear in brackets (1) are in the user's [personal currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_personal.htm&language=en_US). The amount is calculated based on the static conversion rates defined in the Manage Currencies settings in your Salesforce org. If you don't want the transaction amounts in brackets to appear, disable [parenthetical currency conversions](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&language=en_US).

The Corporate Currency Information section provides all the corporate conversion fields and the converted amounts. Similarly, the Functional Currency Information section provides all the functional conversion fields and the corresponding converted amounts, as defined in the [Currency Conversion Amount Fields table](https://help.salesforce.com/s/articleView?id=ind.billing_transaction_amounts_corporate_currency.htm&release=264.0.0&type=5).

The amounts that appear in the Corporate Currency Information (2) and Functional Currency Information (3) sections are calculated based on the advanced currency management conversion rates valid on the transaction's posted or processed date.

![Multiple currencies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_currency_conversion.png)

## Currency Conversion Amount Fields

The table shows the fields that capture the converted amount for both corporate currency and functional currency.

   
| Billing Transaction | Transaction Currency Field | Corporate Currency Field | Functional Currency Field |
| --- | --- | --- | --- |
| Invoice | Total with Tax | Corporate Currency Converted Total Amount With Tax | Functional Currency Converted Total Amount With Tax |
| Invoice Line | Charge Amount | Corporate Currency Converted Total Charge Amount | Functional Currency Converted Charge Amount |
| Invoice Line | Tax Amount | Corporate Currency Converted Total Tax Amount | Functional Currency Converted Total Tax Amount |
| Invoice Line Tax | Tax Amount | Corporate Currency Converted Tax Amount | Functional Currency Converted Tax Amount |
| Credit Memo | Total with Tax | Corporate Currency Converted Total Amount With Tax | Functional Currency Converted Total Amount With Tax |
| Credit Memo Line | Charge Amount | Corporate Currency Converted Total Charge Amount | Functional Currency Converted Charge Amount |
| Credit Memo Line | Tax Amount | Corporate Currency Converted Total Tax Amount | Functional Currency Converted Total Tax Amount |
| Credit Memo Line Tax | Tax Amount | Corporate Currency Converted Tax Amount | Functional Currency Converted Tax Amount |
| Payment | Amount | Corporate Currency Converted Amount | Functional Currency Converted Amount |
| Refund | Amount | Corporate Currency Converted Amount | Functional Currency Converted Amount |
| Debit Memo | Total Charge Amount | Corporate Currency Converted Total Charge Amount | Functional Currency Converted Total Charge Amount |
| Debit Memo Line | Charge Amount | Corporate Currency Converted Charge Amount | Functional Currency Converted Charge Amount |
| Debit Memo Line Tax | Tax Amount | Corporate Currency Converted Tax Amount | Functional Currency Converted Tax Amount |