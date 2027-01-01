---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3671aec5c46ba7c386017a6b8ca11acfbfb3f444f5491e2ab4ad5e94f8e379
title: Inserting Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_inserting_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_inserting_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30aaf3c96e095308dad14b6d55778ebdabd78e243d213cc4dcad6b69a7be1818
description: You can use images in your marketing assets, such as emails and landing pages. Depending on where you store your images, you can choose to insert them from your gallery or from another location.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Inserting Images

You can use images in your marketing assets, such as emails and landing pages. Depending on where you store your images, you can choose to insert them from your gallery or from another location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Whether you use a WYSIWYG editor or HTML, you can insert images into your content.

In HTML, use the image hosting location for the source. The image can be hosted on an outside server or in your gallery. Each time you upload an image to your account, it’s given a location URL that you can reuse. To find the URL, open the file in Account Engagement, and copy the image’s URL from the Location column.

To use .svg images, use the `<img>` tag. Xlink and `<use>` elements aren’t supported.