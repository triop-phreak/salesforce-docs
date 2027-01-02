---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a82ec879a6f2375437cff803d734bff3b4bfe428bd2f53dd68b81f5282cb232
title: Prototyped UI Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-prototyped-cmp.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-prototyped-cmp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b698067b61a10a4ed57ba04873d14a94339ebb18ee43c53ba4a6d0a974b14929
products:
  - B2C Commerce
---
# Prototyped UI Components

Some Storefront Next components are representative of the intended storefront experience and they aren't connected to B2C Commerce for data persistence. Although these components render in the UI, their data is temporary and is lost when the page refreshes. These prototyped components require that you set up third-party data sources through extensions before production use. See [Extend Storefront Next with Features](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-extend.md)

## Account Page Features

These account pages persist data to localStorage or in-memory only.

- Pickup Preferences
- Customer Interests
- Product Category Preferences
- Shopping Preferences
- Size Preferences
- Room Measurements

## Product Detail Page (PDP) Content Sections

These PDP page sections have hardcoded sample data.

- Size guide
- Returns & warranty info
- Buy Now, Pay Later messaging
- Estimated delivery
- Extended product description
- Ingredients list
- Usage instructions
- Care instructions
- Tech specs
- FAQ / Q&A
- Reviews summary
- Reviews list
- Write a Review form
- Shipping estimates

These reviews features have sample data.

- Stars
- AI Summary
- Sort Order
- Search Box
- Name
- Location
- Verified Purchase
- Review
- Helpful
- Report

## Order Confirmation Page

The order confirmation page has help links and a newsletter signup form that are placeholders.

- FAQ link
- Contact Us link
- Returns link
- Newsletter signup

## Contact Form on the About Us Page

The contact form shows a sample success toast and discards the message.

## See Also

- [Provide Data Source Implementations with Adapters](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-adapters.md)
