---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe985947a17d1abefea5b3d4f9f2c1088d4c01cf12aad52fc296d851b5b450f
title: Clone Table Columns from a Vendor to a ServiceNow Personal Developer Instance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_clone_table_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_clone_table_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f8287a27b86f005ee38bbec450484e581669cde7d64b8566507b1db1785cab
description: Prepare a ServiceNow Personal Developer Instance (PDI) for use with Seeding by cloning table columns from a vendor's instance. Clone columns by exporting XML files from the vendor's instance and importing them into the PDI.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Clone Table Columns from a Vendor to a ServiceNow Personal Developer Instance

Prepare a ServiceNow Personal Developer Instance (PDI) for use with Seeding by cloning table columns from a vendor's instance. Clone columns by exporting XML files from the vendor's instance and importing them into the PDI.

To assist users in preparing their ServiceNow Personal Developer Instance (PDI), before starting their work with Own Accelerate, this article provides the procedure to use to clone ServiceNow table columns from Vendor to PDI.

To clone ServiceNow table columns from Vendor to PDI:

1. Navigate to the tables columns list, and do the following:
    1. Enter into the Vendor’s instance.
    2. Click All, enter sys\_dictionary.list, and press Enter.
    3. Filter the fields added to the table, and select the checkboxes to mark them.
    4. Right-click the headers → Export → XML.
    5. Click Download.
2. Navigate to the PDI instance, and do the following:
    1. Click All, enter sys\_dictionary.list, and press Enter.
    2. Right-click the headers → Import XML.
    3. Select the XML file and upload it.