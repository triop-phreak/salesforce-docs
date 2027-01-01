---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 079af4f2ea102fc86f52e96f04d8e5e1712c179032d7ff34a61946f9d4e0cf6a
title: Considerations for Using the Google Analytics Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_considerations_for_using_the_google_analytics_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_considerations_for_using_the_google_analytics_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c2931e51db779c92157af64949c102e54735445e03a3bc0813b4b2d0bc90a43
description: Before using the Google Analytics connector with Salesforce, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using the Google Analytics Connector

Before using the Google Analytics connector with Salesforce, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

This connector doesn’t sync directly with Google Analytics. It captures Google Analytics keyword tags on your marketing assets.

This connector is compatible with Google Analytics 4.

To capture keyword tags, add Google Analytics tracking code to your marketing assets, such as forms and landing pages.

Google Analytics data appears on new prospect records that originate from Google Analytics-tagged links. When an existing prospect clicks a tagged link, no changes are made to their record.

The "utm\_source" value captured by Google Analytics parameters populates the Source field in the Google Analytics section of a prospect record. It can also be set for the default Source field.

The "utm\_campaign" value captured by the Google Analytics parameters populates the Campaign field in the Google Analytics section of a prospect record. To create Account Engagement campaigns instead, enable **Automatically create Pardot campaigns and associate prospects to Pardot campaigns from Google Analytics campaigns**.

UTM is updated only for the first touchpoint.

UTM parameters longer than 50 characters are truncated.

Fields in the Google Analytics connector use Account Engagement values and can't be changed.