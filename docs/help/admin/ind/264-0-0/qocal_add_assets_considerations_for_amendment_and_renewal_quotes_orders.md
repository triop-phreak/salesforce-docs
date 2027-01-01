---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6294ebf5d61394ead442c523c41c2363bc1be1fd84aa1840f50d6cec0915de5a
title: Add Assets Considerations for Amendment and Renewal Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_add_assets_considerations_for_amendment_and_renewal_quotes_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_add_assets_considerations_for_amendment_and_renewal_quotes_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3d00f07da6374c4849ce4061147b62ac6b064d3dbe4f592ebb9e14b911b0b13
description: Before you add assets to an amendment or renewal quote or order, understand how the Contract lookup field and Quote Start Date affect which assets are eligible to appear in the Add Assets modal.
products:
  - Revenue Cloud
release: "264"
---
# Add Assets Considerations for Amendment and Renewal Quotes and Orders

Before you add assets to an amendment or renewal quote or order, understand how the Contract lookup field and Quote Start Date affect which assets are eligible to appear in the Add Assets modal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- When the Contract field on the quote or order is populated, the Add Assets modal shows only assets related to that contract through an Asset Contract Relationship (ACR). Assets that exist on the account but lack an ACR to the specified contract don't appear in the modal, even if they're otherwise eligible.
- When the Contract field is blank, the Add Assets modal retrieves all eligible assets at the account level, regardless of ACR.
- Before clicking **Add Assets** in the Sales Transaction Line Editor, ensure the parent quote's Start Date is set to the current date or a future date; if the Start Date is in the past, adding assets fails with an invalid date error.