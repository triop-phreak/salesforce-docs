---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c53e05deedcec12b5d379319c0a9093944a68893ccb275c9b3a540a06ac2a81c
title: Publish to the App Registry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/commerce-apps/submission-review.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/submission-review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 144142a36335d0c9e2b55e5d24f06ce7bba6fcc0e41c6a8bc006be70ffa02f37
products:
  - B2C Commerce
---
# Publish to the App Registry

This topic is for **ISVs** who want merchants to discover and install the app from Business Manager. Submit your Commerce App to the registry for review and publication.

SIs developing a merchant-specific private app should **not** open a registry PR. Install with WebDAV instead. See [Develop a Private Commerce App](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/private-commerce-apps.md).

## Submission Process

Submit your validated CAP to the [Commerce App Registry](https://github.com/SalesforceCommerceCloud/commerce-apps).

1. Ensure `b2c cap validate` passes with no errors

2. Produce your final `.zip` via `b2c cap package`

3. Issue a Pull Request against the [Commerce App Registry](https://github.com/SalesforceCommerceCloud/commerce-apps) to submit the package along with required metadata (app name, version, description, supported platform versions, documentation)

4. The review team will evaluate your submission and collaborate with your team against your PR before approving.

## Review Process and States

After submission, your app moves through the following states:

**Draft:** Initial submission received, not yet in review.

**In Review:** The review team is evaluating your app.

**Feedback:** Issues found; you need to address review comments and resubmit.

**Approved:** Your app is approved and published to the registry.

**Published:** Available for merchant installation.
