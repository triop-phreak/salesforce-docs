---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72bd96b98acb081b9edea4011eb24330650bcbc7b9cbceb6d3fd87d2f0aaadb3
title: Manage Fee Adjustments and Refunds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_adjustments_refunds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_adjustments_refunds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5916e52e4360777fc93337b6337cfb65ee6dafe9aa5a7a6778fcf23815c711f0
description: Correct inaccurate fees and address overpayments, duplicate payments, and changes to the underlying service.
products:
  - Public Sector
release: "264"
---
# Manage Fee Adjustments and Refunds

Correct inaccurate fees and address overpayments, duplicate payments, and changes to the underlying service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public Sector includes the Recompute API. Use the Recompute API to recompute, dispute, or cancel a fee, and embed the API in any custom workflow that computes or recomputes fees. Pass the Regulatory Transaction Fee record ID in the resource path. In the request body, pass the adjusted amount and the due date for the new records. For more information, see [Recompute Regulatory Transaction Fee](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/connect_resources_rtf_recompute_refund.htm) in the Public Sector Solutions Developer Guide.

Canceling a paid fee triggers a refund. If the fee is unpaid, cancellation closes it with no financial impact.

## Positive Adjustments

Create a positive adjustment when an agency determines that a constituent owes more. For example, an inspection reveals a larger square footage than the constituent declared.

Your workflow calls the Recompute API and passes the Regulatory Transaction Fee record ID and a positive adjusted amount. Salesforce creates a child fee record and generates a new invoice. The constituent then pays the new fee.

## Negative Adjustments and Refunds

To refund an overpayment or a cancellation, create a negative adjustment.

Your workflow calls the Recompute API and passes the Regulatory Transaction Fee record ID and a negative adjusted amount. Salesforce then performs these actions.

- Creates a fee with the negative amount
- Creates a corresponding invoice with a credit memo
- Applies the credit memo to the original invoice
- Unapplies and reapplies payments to the original invoice
- Creates a Refund record that's linked to the Payment record

The original fee keeps the Paid status. The child fee has the Refunded status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note If any step in the chain fails, the entire adjustment rolls back.