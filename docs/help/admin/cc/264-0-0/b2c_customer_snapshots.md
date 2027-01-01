---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c00c1a0477f196fab5a75a7c33b437c76366f758ba7ea06eb07afaaf41e7ba
title: Customer Data Snapshots in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_customer_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_customer_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c02523af3d54f523f73bee7f72d1dcbf35ab44b7d3d5755f5abb64a8a37db8
description: Business Manager provides the ability to export “snapshots” of customer (shopper) data, including orders, lists, and other data. This is useful when you want to delete customer data from the system but retain an archive of it. A snapshot can include different selections of data related to one or more customer accounts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Customer Data Snapshots in B2C Commerce

Business Manager provides the ability to export “snapshots” of customer (shopper) data, including orders, lists, and other data. This is useful when you want to delete customer data from the system but retain an archive of it. A snapshot can include different selections of data related to one or more customer accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Data from some systems (such as B2C Commerce Einstein) is retrieved asynchronously and can be unavailable when a snapshot is initiated. Therefore, the snapshot generation process can take up to nine days.

The data is exported to WebDAV as a set of files. Each file contains one type of data (customer profile data, order data, list data). The number of files depends on the types of data relevant to the exported records and on the number of sites involved. Access the files directly through WebDAV or via the History tab on this page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If a file is empty, or isn’t present, then no relevant data of that type was found for the snapshot.

Reimport files that match standard import types. Other files can’t be directly reimported.

Use Business Manager to:

- Export a customer data snapshot
- Retrieve a customer data snapshot