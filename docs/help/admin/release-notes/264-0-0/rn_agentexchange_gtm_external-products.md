---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf10f3fe09c3a8cd76d9f2f6fbd5d8cabcd401d45ffacf12413978fe80324e0
title: Sell External Products as SaaS or Professional Services with the Go-To-Market App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_gtm_external-products.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_gtm_external-products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de7cb24d2fa979c85532058d374df3b5f6329dff0a15a5244dbd31e176f5bec7
description: Sell External SaaS and Professional Service Products, including implementation, training, alongside your Salesforce apps using private offers in the Go-To-Market (GTM) app. Previously, you had to bill customers separately outside the GTM app, for these external offerings. Now, you can give customers one consolidated invoice for software and services, all from the Salesforce platform.
products:
  - Cross Cloud
release: "264"
---
# Sell External Products as SaaS or Professional Services with the Go-To-Market App

Sell External SaaS and Professional Service Products, including implementation, training, alongside your Salesforce apps using private offers in the Go-To-Market (GTM) app. Previously, you had to bill customers separately outside the GTM app, for these external offerings. Now, you can give customers one consolidated invoice for software and services, all from the Salesforce platform.

**Where:** This change applies to Partners using the AgentExchange Go-To-Market (GTM) app.

**When:** This feature is available to Partners starting October 15, 2026.

**Why:** In addition to a Partner Application - Salesforce Package Product, you can:

- Include implementation services, training, consulting, premium support, or external SaaS Product Offerings as line items on the same private Offer as your Salesforce application. Customers receive a consolidated invoice through the GTM app instead of separate bills from different systems.
- Price external professional service Offerings with flexible billing options. Use recurring billing for ongoing services that co-term with your Salesforce app, or use a one-time charge type for fixed-price engagements billed up front.
- Add professional services during the Order Term through Add-On Offers to support customer expansion or additional implementation needs.

**How:** Work with your Partner Account Manager (PAM) to set up Partner Product Catalogs (PPCs) for your External Product - SaaS or External Product - Professional Service offerings. If you don't have a PAM, open a support case to request this capability. When you create a Partner Provisionable Product (PPP) in the GTM app, select a Product type: **Partner Application - Salesforce Package**, **External Product - SaaS**, or **External Product - Professional Service**. Then select the applicable Charge Type (recurring or one-time) and Product Catalog, describe your custom unit and Product, and choose the appropriate tax category.

For private offers, define a monthly per-unit price for recurring items, or a flat price with an end date for one-time items. Customers see all line items together in the offer view and receive one consolidated invoice.

![New Partner Product dialog with External Product - SaaS and External Product - Professional Service as Product Type options for selling partner-delivered software and services.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_gtm_external_products.png)

#### See Also

- [_ISVforce Guide_: Understand Products in the Go-To-Market App](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-product-types.html)