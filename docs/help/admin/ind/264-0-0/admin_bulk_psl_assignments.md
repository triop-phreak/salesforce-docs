---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41de70dd91d4114421c078c2ddd5cb3d944ba23bf599e6b094ffd465bd47e2c2
title: Assign Health Cloud Permission Sets and Licenses to Multiple Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_bulk_psl_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_bulk_psl_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce570bc1ecdc0456ddbff88783a77cd02ae2ed45e0cc9681527184eaeb3dcde0
description: You can streamline administration by using Data Loader and a spreadsheet to assign permission set licenses in bulk.
products:
  - Health
release: "264"
---
# Assign Health Cloud Permission Sets and Licenses to Multiple Users

You can streamline administration by using Data Loader and a spreadsheet to assign permission set licenses in bulk.

Permission set licenses and permission sets have different purposes. Permission set licenses extend the functionality of a user license, and permission sets extend a user’s functional access without changing a user’s profile. When you assign a permission set, you’re also assigning the associated permission set license.

Before you assign or unassign Health Cloud permission sets and permission set licenses, make sure you meet these requirements:

- You must have administrator permissions and access to the Company Information panel of your org.
- You must have Salesforce Data Loader installed so you can obtain users’ internal IDs as well as the internal IDs of the Health Cloud permission sets.
- You need a spreadsheet application that handles CSV files, such as Microsoft Excel or Google Sheets.

- **[Bulk-Assign a Health Cloud Permission Set or License](https://help.salesforce.com/s/articleView?id=ind.admin_bulk_psl_assign.htm&release=264.0.0&type=5)**  
    To bulk-assign a Health Cloud permission set and permission set license for multiple users, you need the unique ID of the permission set and the unique ID of each user.