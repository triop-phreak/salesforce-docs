---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff0414ac76489920b1d9c8955a8e540cc37a40b4fa23fc6f16c7c3f1c225a89a
title: Let Salesforce Authenticator Intelligently Save Your Automated Verifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8bcb67157d22f92dfccb58b4a9f335b9732f7cf1913962571d63307a9ca6f7e
description: With the help of Einstein, you control whether Salesforce Authenticator automatically trusts requests that you approve three or more times.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Let Salesforce Authenticator Intelligently Save Your Automated Verifications

With the help of Einstein, you control whether Salesforce Authenticator automatically trusts requests that you approve three or more times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

Use the Einstein Automation Settings button on the Settings page to enable or disable this option. When enabled, requests that you trust three or more times are automatically trusted for future logins. Automated verifications are saved indefinitely, or until you remove them from the app. If you disable Einstein Automation, your existing automated verifications remain in place, but no more are saved. Einstein Automation is enabled on new downloads of Salesforce Authenticator with these device settings. iOS has location services permission set to Always and Background App Refresh enabled. Android has location services set to High Accuracy Mode.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Background App Refresh is disabled in Low Power Mode. Forcing your app to close can interfere with request automation.