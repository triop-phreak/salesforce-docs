---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5e52cc0ddccdffb5df97c8a5c0839aa3d007543c1ca437846e01531ac375f50
title: Improve Custom Order Accuracy with Clear Email Receipt Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_punchout_receipt_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_punchout_receipt_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f705c2831d7e01f6f9bf880d830b3462d58d1d8330f8c5926835c4622253cdb
description: Format PunchOut custom item attributes, such as fabric, color, and configuration, as readable details on email receipts instead of raw JSON text. Configure which fields display, such as choice and description labels, to match how these details appear in the cart and on printed receipts. Customers get consistent, accurate documentation of their custom order across every receipt type.
products:
  - Cross Cloud
release: "264"
---
# Improve Custom Order Accuracy with Clear Email Receipt Details

Format PunchOut custom item attributes, such as fabric, color, and configuration, as readable details on email receipts instead of raw JSON text. Configure which fields display, such as choice and description labels, to match how these details appear in the cart and on printed receipts. Customers get consistent, accurate documentation of their custom order across every receipt type.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Advanced | Punchout Configurations** and configure the **Custom Product Property Field Name** field. Add the {ProductFormAttributes} tag to the product section of the e-receipt template.

![Custom Product Property Field Name setting in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_punchout_receipt_attributes.png) ![Custom PunchOut item attributes formatted on an email receipt](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_punchout_receipt_attributes_email.png)

#### See Also

- [_Salesforce Help:_ Supporting PunchOut Webpages on POS App (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&language=en_US)