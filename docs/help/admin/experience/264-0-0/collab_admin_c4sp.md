---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 364269a91f1f3e1548a0c645a4bf6e66053f0d10e828423df1544693c1340e9f
title: Chatter for SharePoint Is EOL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_c4sp.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_c4sp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9913c096bf811be96585a3efbc8204641d7072300a3a6b6afeff41eb91b663c4
description: As of the Summer ’17 release, Salesforce Chatter for SharePoint reached end-of-life and is no longer supported. Chatter for SharePoint was a SharePoint plugin that let users access Chatter feeds from within SharePoint 2010. Salesforce has moved away from this solution to focus its development efforts on other user productivity capabilities. As you move away from the SharePoint plugin, there’s no need to worry about data loss. All Chatter data continues to reside securely in the Salesforce org.
products:
  - Experiences
release: "264"
---
# Chatter for SharePoint Is EOL

As of the Summer ’17 release, Salesforce Chatter for SharePoint reached end-of-life and is no longer supported. Chatter for SharePoint was a SharePoint plugin that let users access Chatter feeds from within SharePoint 2010. Salesforce has moved away from this solution to focus its development efforts on other user productivity capabilities. As you move away from the SharePoint plugin, there’s no need to worry about data loss. All Chatter data continues to reside securely in the Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note We removed the Chatter for SharePoint download from Setup in the Winter ’16 release. Going forward, the connection from SharePoint to the Salesforce org Chatter feed doesn’t function. So, existing users who try to access the plugin get an error message.

To identify users who have the plugin, search in SharePoint for users with access to pages where the Chatter for SharePoint plugin is deployed.

If you want to replace Chatter for SharePoint, we recommend that you move to SharePointAdept Chatter for SharePoint. A usage note, though: SharePointAdept doesn’t create Files Connect file references.

Alternatively, you can build a custom integration using the Chatter public API.

If you have questions, you can reach us by filing a case with Salesforce Support through Salesforce Help.