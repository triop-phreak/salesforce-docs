---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09602152442ffad4aa11f07b2958923b95e175706611c8602a4fa619056123ee
title: List Your Consulting Services on AgentExchange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-list-consulting-services.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-list-consulting-services.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4459039184577b0f0afad1b22809de36478794b60c9b995af6b4a22d2e62838
products:
  - AppExchange
---

# List Your Consulting Services on AgentExchange

When you create a consultant listing on AgentExchange, you’re creating your firm’s public profile. This is where customers evaluate your track record, including competencies, achievements, certifications, and reviews.

This topic walks you through the listing creation process specific to Consulting Partners. If you provide implementation, advisory, training, or managed services, start here.

## Before You Begin

To create a consultant listing, you need:

- A Salesforce Partner Community account
- Access to the AgentExchange Partner Console

While a Partner Community account and lead collection can be configured using any Salesforce org, we recommend using a Partner Business Org (PBO). Unlike trial or standard orgs, a PBO doesn’t expire, so you don’t lose access to your listing management or lead data. It’s also useful to have a dedicated org to track all partner activity.

If you haven’t joined the Partner program yet, see [Get Ready to Distribute on AgentExchange](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-partner-start.md).

## Understand How Consultant Listings Differ from Solution Listings

Consultant listings work differently from package-based solution listings in a few important ways.

- **No security review required.** Your listing doesn’t include a managed package, so there’s no code to review.
- **No approval process.** You can publish your listing immediately. No one reviews it before it goes live.
- **One call-to-action (CTA) button.** Customers see a single Learn More button, not Get It Now or Try It.
- **Competencies tab.** Your listing displays verified competencies, certifications, and CSAT scores pulled from your Partner program activity.
