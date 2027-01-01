---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 855c787a78725020b025144527c6119dc7457c25f98e925feb83066c12c6c38f
title: Quote Autofill from Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_quote_autofill.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_autofill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdfc5b5d59786de3c4bb549981906a8337364084f10e0395387f2df73a6db0b1
description: Use the Autofill Quote action to populate quote header fields from opportunity data and reduce manual entry.
products:
  - Revenue Cloud
release: "264"
---
# Quote Autofill from Opportunity

Use the Autofill Quote action to populate quote header fields from opportunity data and reduce manual entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Quote Autofill from Opportunity accelerator opens a new quote form with header fields populated from opportunity data. Your sales reps review the values before saving the quote instead of reentering information that Salesforce already stores on the opportunity.

If the opportunity has a price book, the accelerator copies the price book to the quote in the background. Your sales reps can start the action from an opportunity or from the quote list view. Bundle installation deploys the Autofill Quote button and quick action metadata and assigns the Autofill Quotes from Opportunities permission set to the admin.

After installation, assign the permission set to your sales reps, add the action to the opportunity layout and quote list view, and add the Account for Quote field to the quote layout. Without the permission set, the action doesn't populate the quote header fields.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the accelerator in a sandbox before assigning it to your sales reps.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A sales rep opens an opportunity for a cloud services renewal and selects Autofill Quote. The new quote form opens with header fields populated from opportunity data. The sales rep reviews the values before saving.

- **[Quote Autofill Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_autofill_components.htm&release=264.0.0&type=5)**  
    Review the action, permission set, and layout field installed with the Quote Autofill from Opportunity bundle.
- **[Assign the Autofill Quotes from Opportunities Permission Set](https://help.salesforce.com/s/articleView?id=ind.rev_acc_assign_autofill_permset.htm&release=264.0.0&type=5)**  
    Give your sales reps access to Autofill Quotes from Opportunities.