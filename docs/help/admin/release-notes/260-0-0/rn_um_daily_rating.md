---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a5ad287048636d5729f74d2a40cc3dae5789df3a1f365ea995a17c48b62ad9a
title: Avoid Unexpected Charges by Monitoring Daily Usage and Overages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_um_daily_rating.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_um_daily_rating.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e46897c3b1687b9e2cc6a64213461aa0cf59723c28955bb57646a8e6b0addd65
description: View your current usage and updated overages on your summaries throughout the billing period. Find the provisional balance on the Wallets page under your usage summary, which updates daily to reflect your current consumption and remaining balance. Help users make informed decisions about purchasing additional packs or commitments. Manage costs more efficiently by avoiding unexpected overage charges before invoice generation.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Avoid Unexpected Charges by Monitoring Daily Usage and Overages

View your current usage and updated overages on your summaries throughout the billing period. Find the provisional balance on the Wallets page under your usage summary, which updates daily to reflect your current consumption and remaining balance. Help users make informed decisions about purchasing additional packs or commitments. Manage costs more efficiently by avoiding unexpected overage charges before invoice generation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**How:** For Salesforce orgs set up before Winter '26, ensure that you deactivate the older cloned versions of the Generate Usage Ratable Summary and Generate Liable Summary flows, and clone and activate the new versions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Before cloning the Generate Liable Summary flow, verify that the Create Liable Summary\_v3 Data Processing Engine job exists and is active. If it doesn't exist or is inactive, turn off the Usage Management setting and turn it on again.