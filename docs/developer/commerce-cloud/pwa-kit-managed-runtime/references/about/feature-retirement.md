---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd616b38ec6b1e3c03172841a4d23bdb2422e64a65518374a84d9913ebddf6b6
title: Feature Retirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/references/about/feature-retirement.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/about-pwa-kit-managed-runtime/feature-retirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9fd904cf1c3e0c5f5c1344a8aa632a29ea64365ff4b6c0a67d1b8f52ab79f52
products:
  - B2C Commerce
---
# Feature Retirement

This page lists Managed Runtime features that are scheduled for retirement or have already been retired. Retirement means the feature is no longer supported after the listed date. Take action before the retirement date to avoid disruptions to your storefront.

**tip:** Watch your email for automated notifications as retirement dates approach. See [Release Notes](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/about-pwa-kit-managed-runtime/about.md) for announcements.

## Scheduled Retirements

| Feature                 | Retirement Date  | Action Required                                                                                                                                                                                      |
| ----------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| x86 server architecture | January 31, 2027 | Switch environments to ARM in Runtime Admin under environment settings. See [Server-Side Rendering Architecture](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md#server-side-rendering-architecture). |
| Node.js 22.x            | June 1, 2027     | See [Upgrade Node Version](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/upgrade-node-version.md).                                                                                                                                    |

## Past Retirements

| Feature                   | Retired            | Notes                                                             |
| ------------------------- | ------------------ | ----------------------------------------------------------------- |
| HTTP proxy configurations | August 31, 2026    | See [Proxy Requests](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/proxying-requests.md).          |
| Node.js 20.x              | April 30, 2026     | See [Upgrade Node Version](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/upgrade-node-version.md). |
| Node.js 18.x              | September 1, 2025  | See [Upgrade Node Version](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/upgrade-node-version.md). |
| Node.js 16.x              | September 13, 2023 | See [Upgrade Node Version](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/upgrade-node-version.md). |
| Node.js 14.x              | September 13, 2023 | See [Upgrade Node Version](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/upgrade-node-version.md). |
