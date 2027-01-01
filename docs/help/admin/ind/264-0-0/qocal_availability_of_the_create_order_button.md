---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8176f237d7776833e9c260427e8dfec68e0b630b2e66aa5d3dbb7eed42eb6c
title: Availability of the Create Order Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_availability_of_the_create_order_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_availability_of_the_create_order_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aed56b3d4ec9ce42c40e909debf474acaacc32b6ca9177be48fa2a917338373f
description: Diagnose and resolve issues when the Create Order button doesn't appear on a quote record, or create an order programmatically using the REST API.
products:
  - Revenue Cloud
release: "264"
---
# Availability of the Create Order Button

Diagnose and resolve issues when the Create Order button doesn't appear on a quote record, or create an order programmatically using the REST API.

## Check Button Visibility Requirements

The visibility of the **Create Order** button isn't affected by whether orders already exist on the quote. Instead, its visibility is determined by user permissions, org enablement, and page configuration.

User permissions

Ensure that you have Create permission on the Order object.

Org enablement

For Account, Quote, or Opportunity contexts, ensure that Orders is enabled in your org. For the Revenue Cloud quote-to-order action, ensure that Revenue Lifecycle Management (Subscription Management and Quote) or Salesforce CPQ is enabled.

Portal users

The Create Order button is hidden for App Store portal users.

Page configuration

The **Create Order from Quote** standard action is added through the Lightning record page, page layout, or highlights panel. If the action isn't on the layout, it doesn't appear.

To resolve a missing button, verify your Order Create permission, confirm that the required Revenue Lifecycle Management or CPQ features are enabled in your org, and check the Lightning record page and highlights panel to ensure that the action is included on the layout.

## API Options for Creating an Order

You can also generate an order using the REST API. Both endpoints enforce server-side permission checks and return an insufficient-access error if you lack quote-to-order or sales transaction permissions.

Convert an accepted quote to an order (Recommended)

Invoke the `createOrderFromQuote` standard action by sending a POST request to `/services/data/vXX.0/actions/standard/createOrderFromQuote` with the quote's record ID. This action directly replicates the Create Order button.

Place a full sales transaction graph

Send a POST request to `/services/data/vXX.0/connect/rev/sales-transaction/actions/place`. This endpoint processes a full sales transaction graph rather than performing a direct quote-to-order conversion.