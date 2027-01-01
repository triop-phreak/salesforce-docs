---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdcbc91f21bb4708f2ee9f645c0736a541ff8ebaaaee49662b4944bae31dd991
title: Browser Security Settings and Visualforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_browser_security_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_browser_security_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c7ec7a4ad6d1deec88ee4cf10283331784a18a32f71f6fa73137ed474afb69
description: Some Visualforce pages are run from *.force.com servers. If you set your browser’s trusted sites to include *.salesforce.com, you must also add *.force.com to the list.
products:
  - Salesforce Platform
release: "264"
---
# Browser Security Settings and Visualforce

Some Visualforce pages are run from \*.force.com servers. If you set your browser’s trusted sites to include \*.salesforce.com, you must also add \*.force.com to the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Depending on your browser and browser settings, you may see an error similar to the following on some pages:

Your browser privacy settings have prevented this page from showing some content. To display this content you need to change your browser privacy settings to allow "Third Party" cookies from the domain MyDomainName\--PackageName.vf.force.com. Alternatively, if your browser is Internet Explorer, you can add MyDomainName\--PackageName.vf.force.com to your trusted sites list in the security options page.

Salesforce includes a Platform for Privacy Preferences Project (P3P) header on some pages. The header is composed of the following settings:

- Purpose: CUR - Information is used to complete the activity for which it was provided.
- Category: STA - Mechanisms for maintaining a stateful session with a user or automatically recognizing users who have visited a particular site or accessed particular content previously; for example, HTTP cookies.
- Recipient: OTR - Legal entities following different practices. Users cannot opt-in or opt-out of this usage.

If your browser is configured to support P3P, this header allows all Visualforce pages to display. For information on P3P, see [Platform for Privacy Preferences (P3P) Project](http://www.w3.org/P3P/).

If your browser is set to block third-party cookies, and it does not use the P3P header, and you see an error similar to the one above, perform one of the following actions:

- Configure P3P for your browser
- Change your browser settings to allow third-party cookies
- Add the appropriate server to your browser's cookies exception list