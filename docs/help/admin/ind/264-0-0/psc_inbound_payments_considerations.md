---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa59d7c398d15bac81167815c54a20cc6c7a03b6c6b010083745a8ab35d7b166
title: Considerations for Inbound Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0681a14b6d5a2f91d814148d2b088c5a9f33dd4b9284929b03a3dd1992b0922d
description: Review these limitations and behaviors before you turn on Inbound Payments.
products:
  - Public Sector
release: "264"
---
# Considerations for Inbound Payments

Review these limitations and behaviors before you turn on Inbound Payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Access

- Inbound Payments requires the permission set licenses and permission sets in [Assign Permission Set Licenses and Permission Sets for Inbound Payments](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_permissions.htm&release=264.0.0&type=5 "Give admins, agency employees, and constituents the access that they need to configure payments, process fees, and pay fees."). If the required access is missing, payment features and actions aren't available to those users in Setup and in Experience Cloud.
- Constituents need the Inbound Payment for Public Sector Access Experience Cloud Users permission set to view and pay fees. Without it, the payment page loads but shows no eligible fees.
- Both the Regulatory Transaction Fee and Invoice objects require sharing. Missing sharing on either object prevents constituents from seeing their fees.

## Invoicing

- Salesforce creates a default tax treatment that isn't taxable when you turn on Inbound Payments in Public Sector Solutions. If your agency requires taxable transactions, configure tax treatments separately.
- Salesforce locks the associated Regulatory Transaction Fee record after it generates and posts an invoice. You can't edit the locked financial fields.
- Salesforce rolls back the entire transaction if invoice generation fails, for example because the billing API is unavailable. Resolve the underlying issue, and then retry.

## Payments and Currency

- The Payment Form component uses the org's default currency in single-currency orgs.
- Multi-currency orgs require invoices in the currency on the Payment Checkout page. A currency mismatch between the invoice and the Checkout page blocks payment processing.
- A fee becomes eligible for payment only when it meets three criteria. The fee needs a Status of Due or Partially Paid, an Invoicing Status of Invoiced and Posted, and a Due Amount greater than zero.

## Adjustments and Refunds

- Positive and negative adjustments create child fee records. The original fee retains its status, and the child fee reflects the adjustment outcome.
- A negative adjustment triggers a chain of record changes, and if any step fails, the entire adjustment rolls back. For the full sequence, see [Manage Fee Adjustments and Refunds](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_adjustments_refunds.htm&release=264.0.0&type=5 "Correct inaccurate fees and address overpayments, duplicate payments, and changes to the underlying service.").
- No workflow ships for the Recompute API, so embed the API call in your own automation.

## Experience Cloud

- Portal users need GraphQL API access controls. If this preference isn't on, payment pages can show zero items, because Salesforce blocks the required GraphQL queries.
- The Payment Form and Payments List components require a valid merchant account ID. If the ID is missing or invalid, the components render but don't process transactions.