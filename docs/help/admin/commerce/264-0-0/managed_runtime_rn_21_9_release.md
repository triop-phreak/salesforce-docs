---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3014e9228e1e272708d5343f1a17f2e9fc62d14677b2a5d88c949649451d32cf
title: Deploy PWA Kit Storefronts with the Managed Runtime (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/managed_runtime_rn_21_9_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.managed_runtime_rn_21_9_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3755b226410bd1d9c3f5e0202d924deb26946c255bedcb3d59dd36a9f94cbb5
description: The Managed Runtime deploys and operates PWA Kit storefronts so that front-end teams don’t have to worry about the operational cost and complexity of running mission-critical, highly scalable infrastructure. Set up single sign-on for authentication and authorization. Manage project users and permissions, auto-scale environments to handle traffic spikes, and protect against denial-of-service attacks.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Deploy PWA Kit Storefronts with the Managed Runtime (Generally Available)

The Managed Runtime deploys and operates PWA Kit storefronts so that front-end teams don’t have to worry about the operational cost and complexity of running mission-critical, highly scalable infrastructure. Set up single sign-on for authentication and authorization. Manage project users and permissions, auto-scale environments to handle traffic spikes, and protect against denial-of-service attacks.

**Where:** Available to all Salesforce B2C Commerce customers.

**When:** September 2021

**How:** Users must have either the Commerce Runtime Manager User or Commerce Runtime Manager Admin role in Account Manager. To get started, see the documentation on the [Salesforce Developers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide) site.

The monitored quota is 200 million page views per year across all projects on the Managed Runtime. You can have up to 100 active environments. To request more than 100 environments, contact support.

The underlying APIs don’t allow public clients, like PWA Kit, to reset passwords and look up orders for guest shoppers. Projects must use a custom API to handle guest password reset verification logic and email sending and guest order lookup.