---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df9c8b885e3fa4100de294d7221f05b9a590eca2cbf2954fa24768351983e1c2
title: Update Instanced URLs in API Traffic (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_update_instanced_urls_in_api_traffic.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_update_instanced_urls_in_api_traffic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 197ef00324ef6b2de28b8f6337170c7e07d6a3b6eb2c8cd7d6fcd6f5078b2c02
description: To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed enforcement to a phased schedule that starts in October 2026 in sandboxes and January 2027 in production.
products:
  - Cross Cloud
release: "264"
---
# Update Instanced URLs in API Traffic (Release Update)

To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed enforcement to a phased schedule that starts in October 2026 in sandboxes and January 2027 in production.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in all editions except Database.com.

**When:** Salesforce enforces this update in phases. For specific enforcement dates, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&language=en_US&type=1).

**Why:** Salesforce is decommissioning the service that supports hard-coded references to an incorrect instance name in API application traffic routing. When you use your My Domain login URL for API traffic, that login method continues to work after your org is moved to another Salesforce instance. Also, because My Domain names are unique, requiring your org’s My Domain login URL adds another layer of security.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note API logins require My Domain URLs, not custom domain URLs. SOAP API logins that use custom domains fail with an HTTP 400 error when Block API traffic that uses an incorrect instanced URL is enabled. Because Salesforce is retiring SOAP API login, migrate to OAuth instead of updating your custom domain configurations. For details, see [Platform SOAP API login() Retirement & new Security Requirements](https://help.salesforce.com/s/articleView?id=005132110&type=1&language=en_US).

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Update Instanced URLs in API Traffic, follow the testing and activation steps.

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264.0.0&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")