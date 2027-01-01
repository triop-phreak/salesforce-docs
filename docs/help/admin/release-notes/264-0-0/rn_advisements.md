---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3338da33bd202cb9277d0e7f05225a0b008002e525869755512ece51f33c0510
title: Catch More Org Risks with an Expanded Advisements Library and In-App Notifications (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_advisements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_advisements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fd59a5485a27cd67668d6b38d1cc1876395684fec9c8a8336cfde39c89da9f5
description: Advisements (beta) now flags up to 21 potential implementation risks, up from 14, with expanded detection for Content Security Policy (CSP) violations, outdated Salesforce API versions, and unused Data Detect scans. You're notified directly in your notification tray when an advisement is generated, completed, or needs attention, so you don't have to check for recommendations manually.
products:
  - Cross Cloud
release: "264"
---
# Catch More Org Risks with an Expanded Advisements Library and In-App Notifications (Beta)

Advisements (beta) now flags up to 21 potential implementation risks, up from 14, with expanded detection for Content Security Policy (CSP) violations, outdated Salesforce API versions, and unused Data Detect scans. You're notified directly in your notification tray when an advisement is generated, completed, or needs attention, so you don't have to check for recommendations manually.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with a Signature Success plan. Advisements (beta) is available only in production orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Advisements is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Why:** Get flagged for emerging risks in your org.

- **Content Security Policy:** Detect CSP violations that block or are on track to block custom Lightning components, across core policy fallbacks, script execution and API connections, page layout and styles, page embedding and framing, and media and asset delivery.
- **Outdated API versions:** Update integrations calling Salesforce API versions more than 3 years old before Salesforce ends support.
- **Data Detect:** Scan for sensitive data and data policy violations if your org has Salesforce Shield provisioned but isn't using Data Detect, so unencrypted sensitive information doesn't go unnoticed in standard text fields.

**How:** Notifications appear automatically in your notification tray when an advisement is generated, completed, or requires attention. No setup is required to receive them. Review, filter, and resolve open advisements from the Advisements (beta) list view in Setup.