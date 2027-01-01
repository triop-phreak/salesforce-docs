---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5970648f898f413e4c97189e27cbd608a1a23f323dcb86ae15e6945eb5958ae
title: Tips for Optimizing Page Layouts for the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_optimizing_for_mobile_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_optimizing_for_mobile_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60a80b4ec9ce7e36781a1d643f07af500561caf5cc6d46830d8003135a9dcad
description: Here are some tips and tricks for making your existing page layouts more mobile-friendly.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Optimizing Page Layouts for the Salesforce Mobile App

Here are some tips and tricks for making your existing page layouts more mobile-friendly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except Database.com</td></tr></tbody></table>

Page layouts containing dozens of fields and lots of related lists might be manageable when viewing records on a computer screen, but on a small mobile device, viewing that same record can be overwhelming. People accessing information using a mobile device are looking for a quick way to get what they need, and making your users sift through hundreds of fields and related lists just doesn’t make sense.

When optimizing a page layout, consider:

- What are the important things to see at a glance?
- What are the important moments for your users when they’re working in the Salesforce mobile app?
- What actions or processes can you automate so that your users don’t have to manually do them?

## The Key: Organize and Minimize Fields

- Use sections to organize information logically, putting the most important things at the top of the page so they show up first. Your users don’t want to search for fields individually. Organizing similar fields in sections will help your users find what they need. They can then easily scroll down the page to the section they care about.
- For accounts, contacts, and leads, you don’t need to put phone or email fields near the top. They’re already quickly accessible via the ![Today Conference Call icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/sfdc1_call.png) and ![Today Email icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/sfdc1_email.png) icons on each record page’s action bar.
- You don't need to keep fields in one column, as the page renders dynamically. Salesforce for iOS or Android will reorder the fields into a single column, while web browsers can show two columns.
- Put the most important fields into the compact layout—which drives record highlights and record preview cards in the mobile app—so they’re available right up front, and so your mobile users don’t have to drill into the record detail.
- Keep the number of required fields to a minimum. Setting a field to required means it must appear on the detail page of all page layouts, so consider whether each field is truly required. You might have to convince stakeholders that a field isn’t actually necessary for a record to be saved.
- If available in your org, think about using record types so that fields that aren’t common to all records don’t have to appear on all records.
- To reduce the number of fields on a screen, consider using default values for new records instead of having the user enter the data.

#### See Also

- [How Page Layouts Work in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=platform.layouts_in_salesforce1.htm&release=264.0.0&type=5 "Use the enhanced page layout editor to customize the layout of an object’s record detail pages, configure actions, and adjust which fields and related lists appear in the Salesforce mobile app.")