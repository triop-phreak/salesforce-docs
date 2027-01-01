---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b95a510776863199f93162cd11e99a62ee4a0a00f7a1c83559df6fff564e8b3
title: "Examples: Flexible Invoicing for Complex Business Models"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_billing_arrangements_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_billing_arrangements_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f0940683d4c35f2b117b06104887ef1e528e019b325550ec7aa7c8f5732c756
description: Billing arrangements can help you manage complex financial relationships by automating the allocation of invoice charges across billing accounts. You can configure billing arrangements for invoicing a billing account that’s different from a service or owning account. You can also split bills for products or services shared by multiple accounts to streamline invoicing with prorated charge allocation. Here are several business scenarios where billing arrangements help businesses by invoicing and billing the right parties.
products:
  - Revenue Cloud
release: "264"
---
# Examples: Flexible Invoicing for Complex Business Models

Billing arrangements can help you manage complex financial relationships by automating the allocation of invoice charges across billing accounts. You can configure billing arrangements for invoicing a billing account that’s different from a service or owning account. You can also split bills for products or services shared by multiple accounts to streamline invoicing with prorated charge allocation. Here are several business scenarios where billing arrangements help businesses by invoicing and billing the right parties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Different Owning and Billing Accounts

Consider a parent-subsidiary business model where the subsidiary company, say Acme Manufacturing, uses a Cloud Storage subscription licensed by the parent company, Acme Corp. Though Acme Manufacturing uses the subscription service, Acme Corp manages the licensing, so all bills go to the corporate headquarters, say Acme Corp, for centralized payment processing.

For this business scenario, let’s use a billing arrangement to clearly demarcate the owning and billing accounts. Create a new billing arrangement to specify the owning and billing accounts, and allocate 100% of invoice charges to the billing account.

- **Owning Account**: Acme Manufacturing that uses the service, and performs any amendments, renewals, and cancellations.
- **Billing Account**: Acme Corp that receives the invoices and handles payments.
- **Billing Profile**: Acme Corp’s billing profile to indicate the billing preferences such as billing contact, billing address, payment terms, and payment method.
- **Billing Percentage**: 100%

![Assign Acme Corp as the billing account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_manage_billing_arrangements.png)

The billing schedule group shows the new billing arrangement with details about the owning and billing account, the assigned billing percentage, together with the billing preferences.

![Billing Arrangement with 100% assigned to the billing account, Acme Corp](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_bsg_billing_arrangements_example1.png)

In the upcoming billing cycle, the invoice is generated based on the billing arrangement details. The generated invoice shows Acme Corp as the billing account (1) with the associated billing arrangement (2) and billing profile (3) stamped on it.

![Generated invoice with billing arrangement details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_billing_arrangements_example1.png)

## Shared or Split Billing Across Accounts

Consider a shared service model where multiple organizations share infrastructure, software, or services with proportional cost allocation. Three companies—SmartBytes, AT&T, Acme Corp—share a few services that are owned by SmartBytes. SmartBytes, AT&T, and Acme Corp share costs for the shared services based on this split configuration.

- SmartBytes: 40%
- AT&T: 30%
- Acme Corp: 30%

For this business scenario, let’s create a split billing arrangement where the entire service or order is owned by one account, SmartBytes, but billed to all the three organizations, SmartBytes, AT&T, and Acme Corp.

- **Owning Account:**SmartBytes that owns the shared infrastructure
- **Billing Accounts:** SmartBytes, AT&T, Acme Corp
- **Billing Arrangement Lines:** SmartBytes, AT&T, Acme Corp
    - SmartBytes: 40%, including any remainders
    - AT&T: 30%
    - Acme Corp: 30%

The billing arrangement “SmartBytes” Split (1) is created for the order (7) that’s owned by SmartBytes. The billing arrangement has three billing arrangement lines (2). Each billing arrangement line (3) includes the billing account (4), it’s corresponding billing profile (5), and the allocated billing percentage (6).

![Split billing arrangement showing billing arrangement lines and order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_billing_arrangement_lines_example2.png)

Here’s a view of the billing arrangements for each account as seen on the Billing Arrangements tab. The SmartBytes owning account is allocated zero billing percentage but the SmartBytes billing account pays 40%, AT&T billing account pays 30%, and Acme Corp pays 30% of the total order amount.

![Split billing arrangement for SmartBytes, AT&T, and Acme Corp.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_order_billing_arrangement_example2.png)

When the order is activated, the same billing arrangement is applied and stamped on the billing schedule groups. When the invoice is then generated, three separate invoice documents are produced, one for each account. You can view the invoices in the All Invoices tab of the order. The invoice amounts are based on the percentages defined in the billing arrangement.

![Invoices generated for each billing arrangement line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_billing_arrangement_invoices_example2.png)