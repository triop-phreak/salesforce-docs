---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54903d627f6bf3151014b40f68134d48778e2c5ed08ba53982272d0c5a171c97
title: Salesforce Point of Sale Version 12.7.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_fourth_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fourth_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 325768c9c73f58e5441814b868911e2cba58d1cecc522209f45b3ea0fe52ded2
description: The 12.7.1 release occurs between November 30, 2026 and January 21, 2027.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Point of Sale Version 12.7.1

The 12.7.1 release occurs between November 30, 2026 and January 21, 2027.

The release is available to test November 30, 2026. ABM date: January 21, 2027. Hyperforce Production date: January 11, 2027.

Your testing team may find the available version 12.7.1 (28159) available to test in their TestFlight application.

- **[Capture Your Own Customer Data from External Systems on Profiles and Receipts](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_custom_customer_attributes.htm&release=264.0.0&type=5)**  
    Capture, view, and update custom customer data, such as booleans, decimals, and strings, on customer profiles and order receipts. Map custom fields from your CRM or ERP system, such as NetSuite, to layouts, edit forms, and receipts with PS tags. Input constraints help keep the values your team enters accurate.
- **[Stay Compliant with EFSTA Fiscalization Rules Without Disrupting Sales](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_efsta_multi_mode_auth.htm&release=264.0.0&type=5)**  
    Adapt to EFSTA’s updated authentication requirements and keep fiscalizing orders at every register. With EFSTA multi-mode authentication, POS devices send the store and register details that EFSTA now requires. In multi-mode stores, each Electronic Fiscal Register (EFR) can also use its own authentication URL.
- **[Streamline Customs Tracking and Scale Catalog Invoicing for Mexico](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fiscalpop_mexico_product_fields.htm&release=264.0.0&type=5)**  
    Simplify cross-border operations and support complex product catalogs by mapping item-specific attributes at the product level. POS automatically fetches and populates IRS catalog codes (claveProdServ), customs entry numbers (pedimento), and product IDs during order processing to construct fully compliant fiscal requests.
- **[Keep Financial Records Accurate by Tracing Gift Card Refunds to the Exact Card](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_gift_card_number_return_tlogs.htm&release=264.0.0&type=5)**  
    When your payment processor provides the gift card number, such as SVS gift cards through Adyen, your Return Order TLogs show the full number for each refund. Your finance team can then record each refund against the right card, balance your ledgers, and avoid chasing down unexplained differences caused by masked numbers.
- **[Authenticate Punchout Web Pages Effortlessly Using Associate SSO Tokens](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_sso_punchout.htm&release=264.0.0&type=5)**  
    Configure store settings so that logged-in store associates automatically carry their authentication state into Punchout URLs. Choose between Salesforce site redirection or passing access tokens in headers for external merchant sites. Your associates get fast, frictionless access to case pages, order histories, and external web resources without additional login steps.