---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ba0fa072183e3f2b3ecda44718fa79c4e0b0fbaf932c2b6ecb1b9993a7e3e39
title: Control Which Landing Page Content Users Can Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_landing_pages_content_regions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_landing_pages_content_regions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39ba420db198525e1c3ec107fa62cbedc21c9dd565f66d22f0a10ecc99527a69
description: To allow edits to certain parts of your marketing content, lock down areas of your classic layout templates with content regions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Control Which Landing Page Content Users Can Change

To allow edits to certain parts of your marketing content, lock down areas of your classic layout templates with content regions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

To make parts of a layout template editable, add the pardot-region attribute to the HTML element and give it a name. Verify that syntax is complete, and note that regions can’t be nested. Avoid renaming a region that’s used on a landing page, because it can cause content to break.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example `<p pardot-region="text_block2">` makes the p element named text\_block2 and the elements that it contains editable.

To specify which editor types you can use to edit regions, add `pardot-region-type="<type>"` to the element.

This table lists the supported editors and which HTML tags can be a content region.

 
| **Editors** | **HTML Tags** |
| --- | --- |
| Link | a |
| Image | img |
| HTML | code, pre |
| Simple (default), Basic (cke-simple) | address, b, big, blockquote, caption, cite, del, dfn, em, h1, h2, h3, h4, h5, h6, i, ins, kbd, p, q, s, samp, span, small, strike, strong, sub, sup, u, var |
| WYSIWYG (default), Simple, HTML, Basic | article, aside, div, dt, dd, figure, figcaption, li, footer, header, main, section, td |
| None | All other tags |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example The `simple` attribute restricts this region to the Simple editor: `<p pardot-region="text_block2" pardot-region-type="simple">Content content content.</p>`