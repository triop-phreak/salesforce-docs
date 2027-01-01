---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45349d9fc0249b574dea70c33a208d41d69544f281506015a9fe6945cdd57ac
title: Manage Cross Cloud Parings with New Utilities Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_cross_cloud_connect_enhancement_w9691780_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_cross_cloud_connect_enhancement_w9691780_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3815af2bbf703f3a6c5683d40ffc082d3236cf6cc5d562770c9da6d94391973
description: New Cross Cloud utilities features help you manage B2C Commerce cross-cloud instance pairings and review trusted tenants.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Cross Cloud Parings with New Utilities Features

New Cross Cloud utilities features help you manage B2C Commerce cross-cloud instance pairings and review trusted tenants.

Why: Use the new Cross Cloud disconnect feature to clear tenant group information from the B2C Commerce database. After tenant group information is cleared, you can pair your B2C Commerce instance with another Salesforce tenant and include the tenant group owned by that Salesforce org.

Use the New Peer to Peer tab in Business Manager Cross Cloud Trust to review the tenants and applications that your B2C Commerce instance is configured to trust.

How: To use the Disconnect button, select Business Manager **Administration** | **Global Performance** | **Cross Cloud Trust** and select the Tenant Group Tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The Disconnect button is only displayed if B2C Commerce is configured with a tenant group.