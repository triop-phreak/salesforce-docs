---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f1ca0e25bd8ef8234b8a27e05ba633a6d5c54445ed1e84639066c9c3e32baed
title: Enforce Legal Notice Requirements During Vehicle Collections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_enforce_legal_notice_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_enforce_legal_notice_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aefffedc30897df045a3a8a454911bd5db077dee81a3e2a2b5221ef5e8bd14c7
description: Configure the legal notices your region requires before recovery, and keep an auditable log of every notice sent so your team stays compliant.
products:
  - Cross Cloud
release: "264"
---
# Enforce Legal Notice Requirements During Vehicle Collections

Configure the legal notices your region requires before recovery, and keep an auditable log of every notice sent so your team stays compliant.

Set up the notices your organization must send during the collections and repossession lifecycle, and track them automatically. Notice rules define which legal notices are required and when; each notice sent is captured in a log tied to the collection plan milestones (such as Notice of Summoning Arrears Sent and Notice of Default Sent), giving your team a defensible compliance record.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** The Automotive Foundation User and Vehicle and Asset Finance Foundation permission sets are prerequisites. Assign the Industries Repossession Management permission set to those users. To set up document compliance, an admin also enables the document validation settings in Setup: from the Advanced Document Validation Settings page, turn on Advanced Document Validation and, for generative-AI extraction, AI-Powered Document Validation.

**How:** Configure Repossession Notice Rules in the Collections and Recovery settings. As the account progresses through collection plan milestones, the system records each required notice in the Repossession Notice Log.