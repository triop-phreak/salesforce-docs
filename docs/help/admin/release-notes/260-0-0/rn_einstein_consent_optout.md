---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf2274230e3a7f03cdf191662bb4f1880219bed6a1d329cbff508f24d8e71454
title: Opt Out of Allowing Salesforce Access to Customer Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_consent_optout.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_consent_optout.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2539300b726f874c89cb6d44b473698e18df29494357425c8125619e3671ceac
description: You can now use a self-service toggle in the Setup UI to opt out of allowing Salesforce to access Customer Data in your org. Previously, opting out required customers to submit a support case.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Opt Out of Allowing Salesforce Access to Customer Data

You can now use a self-service toggle in the Setup UI to opt out of allowing Salesforce to access Customer Data in your org. Previously, opting out required customers to submit a support case.

Allowing access gives Salesforce consent to use Customer Data, as defined in our Main Services Agreement (MSA), in your org for the following purposes:

- Train global predictive AI models for use by the services and features to which you have access
- Improve the services and features to which you have access
- Conduct research into and development of new services and features

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Access to Customer Data is on by default unless you’re using Government Cloud or your organization has already decided not to share Customer Data with Salesforce.

If you turn off Salesforce access to Customer Data in your org:

- No new data is shared. Salesforce retains your collected data for up to 30 days, after which it’s deleted and can’t be recovered.
- No Salesforce employee will view your Customer Data outside of a support case, a pilot, or as otherwise described in your legal agreements.

**Where:** These changes apply to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions.

**When:** Consent management for data sharing is available starting February 4, 2026.

**How:** In Setup, go to Einstein Setup and turn on Einstein if it’s not already enabled. Go to Opt Out of Customer Data Access and turn consent on or off.

![In Setup, opt in or out of Customer Data sharing with Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_einstein_consent_optout.png)

#### See Also

- [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&language=en_US)