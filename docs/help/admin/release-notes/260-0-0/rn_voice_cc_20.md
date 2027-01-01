---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 665d4f7f2d3c2c910aa877a1514245d8d1592e82c75fdf7b2756c0d8fc7b6524
title: Get the Latest Enhancements for Your Amazon Connect Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_voice_cc_20.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc_20.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972942290d6480afa992fd42c6e4cb3a20890de48bb02a9b3e4ccb168663bfbc
description: Update your contact center to version 20.0 to unlock the latest Service Cloud Voice features. This version introduces a Lambda layer for running service health checks, and contact flows and subflows for voicemail drop. To test the updates before they go live in production, deploy them to your sandbox first.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get the Latest Enhancements for Your Amazon Connect Contact Center

Update your contact center to version 20.0 to unlock the latest Service Cloud Voice features. This version introduces a Lambda layer for running service health checks, and contact flows and subflows for voicemail drop. To test the updates before they go live in production, deploy them to your sandbox first.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions. Available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Service Cloud Voice with Amazon Connect
- Service Cloud Voice with Partner Telephony from Amazon Connect

Service Cloud Voice is available in Agentforce Sales (formerly Sales Cloud), Agentforce Service (formerly Service Cloud), and Government Cloud with the Service Cloud Voice add-on license. It’s also available in Agentforce for Industries built from Sales or Service. [View supported editions](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Voicemail Drop is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Why:** Contact center version 20.0 includes several key capabilities:

- Introduces a contact flow and subflows to handle call disconnect events, and updates the Lambda function to fetch the default recording URL for voicemail drop.
- Introduces an S3 role to perform CRUD operations in the S3 bucket for voicemail drop.
- Provides an option to install a Health Check Lambda layer to run self-service checks for contact centers.
- Includes Lambda optimizations to support unified routing transfers.

#### See Also

- [_Salesforce Help:_ Contact Center Version 20.X (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_cc20.htm&type=5&language=en_US)