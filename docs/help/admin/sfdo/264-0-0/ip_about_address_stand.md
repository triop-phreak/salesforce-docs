---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7908bd61bb1fdd0de8bc145928d822c2b0431375404ede1469a378d457dc9fe
title: How Data Integrity Manages Address Standardization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_about_address_stand.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_about_address_stand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80fa76f9f71bfa067427d5f56ac816484808b8d5170de82b743201468b89c89d
description: Incorrectly formatted addresses are costly and can lead to undeliverable mail. Address standardization in Data Integrity helps you avoid incorrectly formatted addresses by making updates based on the specific standards of your locale's postal authority. This includes city names, street abbreviations, and more.
products:
  - Nonprofit
release: "264"
---
# How Data Integrity Manages Address Standardization

Incorrectly formatted addresses are costly and can lead to undeliverable mail. Address standardization in Data Integrity helps you avoid incorrectly formatted addresses by making updates based on the specific standards of your locale's postal authority. This includes city names, street abbreviations, and more.

The only requirement is [selecting your base country](https://help.salesforce.com/s/articleview?id=sfdo.ip_install_data_integrity.htm).

Schedule one-time or recurring address standardization updates to ensure that your constituent addresses meet local postal service standards. Address standardization changes the Address on the Household Account; unlike NPSP address verification, address standardization doesn't create a new Address record.

In addition to address standardization, you can also use [address verification](https://help.salesforce.com/s/articleview?id=sfdo.npsp_configure_addresses.htm) in NPSP to see if addresses exist when you try to add them. However, using both services may be more costly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-insights_platform-264-0-0-production-enus/7926c40a-f617-4a47-9764-2ce4b6c2d394/images/icon_note.png)

Note Be sure that your data is backed up before proceeding. See [Export Backup Data from Salesforce](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5) in Salesforce Help.