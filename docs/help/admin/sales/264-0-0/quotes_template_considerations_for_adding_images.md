---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87448fb0ad18163cb8b1e8940b97373c7bfdbeba334b09b2ca06b39223cf95f4
title: Considerations for Adding Images to Quote Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_template_considerations_for_adding_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_template_considerations_for_adding_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3f7b490aae75c6cc1cded70e63570f871e18282ed2dc075798dc65cc136066
description: Before you add images to quote templates, consider a few key points.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Adding Images to Quote Templates

Before you add images to quote templates, consider a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- You can store images for uploading in your file system or in Salesforce CRM Content.
- If you store images on the Documents tab or the Static Resources page, you get a web address that you can use to insert the image.
- If you insert an image that’s too large, it’s cropped when users create quote PDFs from the template. To prevent cropping, click **Save and Preview** after you insert an image, and then resize the image as needed.
- To insert an image from a _public_ web address outside Salesforce (such as your company’s website), contact Salesforce and ask to have the public URL allowlisted for your Salesforce org.

#### See Also

- [Add an Image to a Quote Template](https://help.salesforce.com/s/articleView?id=sales.quotes_template_add_images.htm&release=264.0.0&type=5 "Show an image, such as your company logo, in your quote template’s body, header, or footer.")