---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e0c80c12ce07d6b50bfc8c989fbfd0470391462cd377f418d2727e45f072bc9
title: Advisements (Beta) FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advisements_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advisements_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0959e0c8a3ab65dd04028ba119ea19f370e85cde2c97b9fccd5dafae5d9b3d82
description: Get answers to common questions about Advisements (beta).
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Advisements (Beta) FAQ

Get answers to common questions about Advisements (beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advisements is a pilot or beta service subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Which Orgs Can Use Advisements?

During the beta program, Advisements is available to orgs with a Signature Success plan. Salesforce plans to make Advisements available to more customers in a future release.

## Is Advisements Turned On Automatically?

No. During the beta program, a Salesforce admin in an org with a Signature Success plan turns on Advisements from Setup at any time. For steps to turn on Advisements, see [Set Up Advisements (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.advisements_setup.htm&release=264.0.0&type=5 "As a Salesforce admin, turn on Advisements (beta) from Setup to start generating org-specific health recommendations. If you use a cloned or custom Salesforce admin profile, also make Advisements (beta) visible in the App Launcher.").

## Does Advisements Cost Extra?

No. Advisements is included at no additional cost and doesn't require an add-on license.

## Who Can View and Resolve Advisements?

Admins can turn on, view, and resolve advisements. A user has admin access if they're a System Administrator, or have the Customize Application or Modify All Data permission. Advisement records belong to your org, not to an individual user.

## Does Advisements Put Org Performance or Data Security at Risk?

No. Advisements backend services are hosted on Hyperforce infrastructure, and are run with no impact on performance. All data is part of the trust layer and we follow security and data governance best practices.

## Does Advisements Use AI to Generate Advisements?

No. Advisements doesn't use AI or LLMs to generate advisements.

## Why Do Only Some Advisements Appear?

Salesforce generates advisements from your org's configuration, metadata, and telemetry. You see only the advisements that apply to how your org is set up.

## Is Advisements Available in Sandboxes?

No. Advisements is available only in production orgs.