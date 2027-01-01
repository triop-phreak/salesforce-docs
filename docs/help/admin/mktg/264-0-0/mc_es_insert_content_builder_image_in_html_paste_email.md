---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aab71e4ed26fbb5a8cd56f60e9b370aa6964e355faff78d265e573fad2de7a2
title: Insert Content Builder Image in HTML Paste Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_insert_content_builder_image_in_html_paste_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_insert_content_builder_image_in_html_paste_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c45a4d9acc757cbd45e6561a2454ae00df86de11a5ba30e34597fff9987692d6
description: Use the image URL of your Content Builder image in an <img src> reference tag in your Email Studio HTML paste email.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Insert Content Builder Image in HTML Paste Email

Use the image URL of your Content Builder image in an `<img src>` reference tag in your Email Studio HTML paste email.

1. Navigate to Content Builder.
2. Click your image.
3. Click **Copy** for the URL in image details.
4. Open the email for editing in code view.
5. In the HTML editor, insert an img src reference tag and paste the URL.
    
    You end up with code similar to: `<img src="https://www.example.com/lib/fe12345c67d890/m/1/#####.jpg">`.
6. Save your work.