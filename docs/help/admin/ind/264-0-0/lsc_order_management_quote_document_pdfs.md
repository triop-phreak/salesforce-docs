---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5700344ac9cad2fe70027cab18949639fbddc38b47cf73b3bac4cb8bea95eb7
title: Quote Order PDFs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_quote_document_pdfs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_document_pdfs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c3398f85ec4201f5dbf07fb6fec9e5e4edfb7828dc5a05768b2e36a9c58fc11
description: Configure a PDF template to generate PDFs after creating a quoted order. You can generate PDFs from the web and iPads. However, you can view and edit PDFs only from the web.
products:
  - Life Sciences
release: "264"
---
# Quote Order PDFs

Configure a PDF template to generate PDFs after creating a quoted order. You can generate PDFs from the web and iPads. However, you can view and edit PDFs only from the web.

When a field user completes a sale, they can capture the customer's signature on the quoted order. Capturing the customer's signature gives a documented, formal record of who confirmed the order—for example, a pharmacy store manager confirming a purchase. A field user can capture a signature by using only their iPad, whether they're online or offline.

When a field user is offline, the device encrypts and stores the signature locally, then syncs it to Salesforce after connectivity restores. The signing experience is identical online and offline, so field users don't need to change how they capture a signature based on connectivity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Quote Line Items component supports up to 700 line items for PDF generation. For handling up to 2,000 products, use the Related Record Table component to configure quote line items in the Quotes page.

- **[Create a Quote Document Template](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote_document_template.htm&release=264.0.0&type=5)**  
    Add a digital signature component to your quote document template so field reps can capture a customer's signature at the point of sale.

#### See Also

- [Considerations for Creating Quote PDFs](https://help.salesforce.com/s/articleView?id=sales.quotes_considerations_for_creating_pdfs.htm&type=5&language=en_US)