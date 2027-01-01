---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51ce5f537bbed0351a66544647799084ed848907da7427fe189199f7fd85e928
title: Secure Your Business Manager Import Export Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_secure_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_secure_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9ced0b02b89d6d91fd037e52c0745bdffa14746e6495148884c507f0031cf9
description: Use the new Access_Customer_and Customerlist_Impex permission to restrict access to the customers and customer list in the Business Manager Import and Export module. The new permission is a site-specific functional permission that enhances data security and compliance. Now, only authorized users can import and export data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Secure Your Business Manager Import Export Access

Use the new `Access_Customer_and Customerlist_Impex` permission to restrict access to the customers and customer list in the Business Manager Import and Export module. The new permission is a site-specific functional permission that enhances data security and compliance. Now, only authorized users can import and export data.

**Why:** This permission update provides better control over data import and export operations. It helps organizations maintain data integrity and follow security policies.

**How:** Administrators can set up the new functional permission. In Business Manage, select the **apps icon** | **Administration** | **Organization** | **Roles** | **Role** | **Functional Permissions**. Users with the assigned permission have access to the import and export buttons. Files aren't visible in the status overview on the Import and Export page. Users without the permission can’t access functions or view files in the status overview..