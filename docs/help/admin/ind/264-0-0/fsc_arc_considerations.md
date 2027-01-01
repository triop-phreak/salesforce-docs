---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ef790e0448f8e2b0c3a70a2b6be01e51e12a9532975c97f6f732348b5d2b489
title: Considerations and Limitations for Actionable Relationship Center (Original ARC)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e6bc98d19270405132ed3789141ad6a2e9e72f9025fbf5995b182edd25726d
description: Here are some things to keep in mind when you implement Actionable Relationship Center (ARC).
products:
  - Financial Services
release: "264"
---
# Considerations and Limitations for Actionable Relationship Center (Original ARC)

Here are some things to keep in mind when you implement Actionable Relationship Center (ARC).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Summer ’22 offered a new version of Actionable Relationship Center. For instructions on using this new version, see [Create and View Custom ARC Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_build_custom_graphs.htm&release=264.0.0&type=5 "Use this version of the Actionable Relationship Center (ARC) to build custom ARC Relationship Graphs with objects that are important to your users. Add the ARC Relationship Graph component to record pages to let your users view and interact with records. Customize card names, display fields, and object and record actions so your users can easily navigate and engage with records during customer interactions.").

## General

There’s no limit to the number of relationship columns you can display in ARC.

ARC displays up to 10 related lists that have a configured compact layout.

ARC isn't available in the Salesforce mobile app.

Record cards only show the first two fields that appear on the associated record’s compact layout.

ARC cards show actions based on available actions in the record page layout.

Custom actions can be added to record previews, but not to record cards.

ARC supports the following screen resolutions for Internet Explorer 11:

- 1920 x 1080
- 1600 x 1200
- 1440 x 900
- 1366 x 768

## ARC - Financial Services Cloud Component

The ARC - Financial Services Cloud component is used in the older version of ARC.

- This component isn’t available in Experience Cloud.
- This component isn’t extensible to packages.

When ARC - Financial Services Cloud is a stand-alone component on a page layout, the record preview border in ARC is the background color. When ARC - Financial Services Cloud is embedded in a tab component, the record preview border in ARC is white.

Lightning Web Components don’t support preview capability for Internet Explorer 11. See _Get Started with Salesforce_: Considerations for Microsoft Internet Explorer for more information.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Support for Internet Explorer 11 to access Lightning Experience is retiring beginning in Summer ’16.

- You can continue to use IE11 to access Lightning Experience until December 16, 2017.
- If you opt in to [Extended Support for IE11](https://help.salesforce.com/articleView?id=000233325&type=1&language=en_US), you can continue to use IE11 to access Lightning Experience until December 31, 2020.
- IE11 has [significant performance issues](https://help.salesforce.com/apex/HTViewSolution?urlname=Internet-Explorer-Performance-Characteristics-for-Lightning-Experience&language=en_US) in Lightning Experience.
- This change doesn’t impact Salesforce Classic.

Some objects have no Lightning Web Component compact layouts defined and, as a result, have no preview capability. For Lightning Web Components without preview capability, the record preview is a blank sidebar web component. See _User Interface API Developer Guide_: Supported Objects for more information.

The Notes & Attachment cards don’t have customizable compact layouts. These cards always display the Last Modified Date and File Type fields.

#### See Also

- [_Get Started with Salesforce_: Considerations for Microsoft Internet Explorer](https://help.salesforce.com/articleView?id=getstart_browser_considerations_ie.htm&language=en_US)
- [_Get Started with Salesforce_: Supported Browsers for Lightning Experience](https://help.salesforce.com/articleView?id=getstart_browsers_sfx.htm&language=en_US)
- [_User Interface API Developer Guide_ : Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm)