---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15284afbb28a8f9311cb20b828cbf9d72f9eec81fc4718028add02bbcac73804
title: Update Instanced URLs in API Traffic (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_update_instanced_urls_in_api_traffic.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_update_instanced_urls_in_api_traffic.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43543edcbc75647dec14aeb654dcb6b0221ea948c25d335d1949a0a089731730
description: To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed the enforcement date to Spring ’27.
products:
  - Cross Cloud
release: "262"
---
# Update Instanced URLs in API Traffic (Release Update)

To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed the enforcement date to Spring ’27.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in all editions except Database.com.

**When:** This update is postponed to Spring ’27. Salesforce enforces this update in phases. For specific enforcement dates, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&language=en_US&type=1).

**Why:** Salesforce is decommissioning the service that supports hard-coded references to an incorrect instance name in API application traffic routing. When you use your My Domain login URL for API traffic, that login method continues to work after your org is moved to another Salesforce instance. Also, because My Domain names are unique, requiring your org’s My Domain login URL adds another layer of security.

**How:** Replace instanced URLs in your API calls with your My Domain login URL.

To test this change, from Setup, in the Quick Find box, enter My Domain, and then select **My Domain**. Under Redirections, enable **Block API traffic that uses an incorrect instanced URL**. If you enable this change before the related known issue is resolved, SOAP login URLs via Visualforce pages can return a 400 Bad Request error.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Update Instanced URLs in API Traffic, follow the testing and activation steps.

#### See Also

- [_Knowledge Article_: End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&type=1&language=en_US)
- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=262.0.0&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")