---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b834f66692c3077a587cd0b75d2063e2aced8f8854bf1a76478d48d7508a91c6
title: Enhanced Landing Page Record Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lps_fields_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_fields_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45c369b2f6d0660a57173de5a7fd28f33929a800bd7ccde1f82d0b773e57095e
description: Enhanced landing pages in Account Engagement include a variety of fields that contain content, redirect instructions, and other helpful information. Sections include Information, Engagement Metrics, Publication Information, System Information, and Content and Settings tabs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enhanced Landing Page Record Fields

Enhanced landing pages in Account Engagement include a variety of fields that contain content, redirect instructions, and other helpful information. Sections include Information, Engagement Metrics, Publication Information, System Information, and Content and Settings tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you don’t see these fields, your landing page records require customization. An admin can add the Content and Settings tabs in the Lightning App Builder.

## Information

- Landing Page Name—The descriptive name of the landing page. This value isn’t visible to landing page visitors.
- Campaign—The name of the campaign associated with the landing page.
- Content—The HTML of your landing page. The content HTML file is stored behind the scenes, but you can access a preview of the landing page on the Content tab.
- Status—The status of the landing page. Available values are Draft, Published, and Published (with changes). Default value is Draft.
- Public Link—The public URL where the landing page is available based on your primary tracker domain. This field is blank until you publish the landing page for the first time. The URL is removed when the landing page is unpublished.
- Content Last Saved—The timestamp for the most recent update to the landing page. Changes to these fields trigger the timestamp to be updated: Landing Page Name, Campaign, Content, Header Code, Footer Code, Vanity URL, Search Engine Indexing, and Unpublish Redirect URL.
- Content Last Saved By—The name of the person who most recently updated the landing page. Changes to these fields trigger the timestamp to be updated: Landing Page Name, Campaign, Content, Header Code, Footer Code, Vanity URL, Search Engine Indexing, and Unpublish Redirect URL.
- Last Published—The timestamp for the most recent publication of the landing page.
- Last Published By—The username of the person who most recently published the landing page.
- Hide from Search Engine Indexing—Indicates whether the landing page is available for public search. By default, landing pages are searchable, so the box is deselected.
- Vanity URL—The path portion of your preferred landing page URL to be appended to your tracker domains. The Vanity URL field doesn’t support a full URL.
- Unpublish Redirect URL—The URL used when the landing page is unpublished. By default, an unpublished landing page redirects to the website in Account Engagement Settings. To redirect viewers to another site, enter a complete URL that starts with https://.

## System Information

- Created By—The username of the person who created the landing page record.
- Last Modified By—The username of the person who most recently edited any part of the landing page record.
- Source—Indicates either a classic landing page or an enhanced landing page. Classic landing pages are labeled Account Engagement. Enhanced landing pages are labeled Salesforce.

## Settings Tab

- Header Code—A field for more styles, links, and scripts. This field appears in the Settings tab.
- Footer Code—A field for more styles, links, and scripts. This field appears in the Settings tab.