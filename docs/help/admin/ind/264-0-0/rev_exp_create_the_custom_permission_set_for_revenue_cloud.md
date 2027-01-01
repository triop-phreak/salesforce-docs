---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c37da8c40700ccf4ab19a22170c885518fb8d0e5e02aa065804f56a61951e149
title: Create Custom Permission Sets for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_create_the_custom_permission_set_for_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_the_custom_permission_set_for_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 596839034229de3e50d32de955eabbdfbb083d7fe4169ae12b725d45f5dd60e5
description: Build a Permission Set that grants your Partner Community or Customer Community Plus users exactly the RCA or RCB capabilities they need (no more, no less) by module. Because Permission Sets are license-scoped, create one Permission Set for Partner Community and a separate Permission Set for Customer Community Plus if your org supports both.
products:
  - Revenue Cloud
release: "264"
---
# Create Custom Permission Sets for Revenue Cloud

Build a Permission Set that grants your Partner Community or Customer Community Plus users exactly the RCA or RCB capabilities they need (no more, no less) by module. Because Permission Sets are license-scoped, create one Permission Set for Partner Community and a separate Permission Set for Customer Community Plus if your org supports both.

Before you start, confirm whether your org has a Revenue Cloud Advanced (RCA) license, a Revenue Cloud Billing (RCB) license, or both. Your license determines which module sections apply to your setup.

1. From Setup, in the Quick Find box, search for and select **Permission Sets**.
2. Click **New**.
3. Enter a descriptive label, for example Partner Community Revenue Cloud Access.
4. For User License, select the matching license.
    - Partner Community (or Partner Community Login User) for partner users.
    - Customer Community Plus (or Customer Community Plus Login User) for customer users.Each permission set works only with its matching license. A Customer Community Plus permission set can't be assigned to Partner Community users, and a Partner Community permission set can't be assigned to Customer Community Plus users.
5. Save your changes.
6. From the Permission Set's detail page, go to System Permissions, click **Edit**, and turn on the permissions for the modules covered by your org's licenses (RCA only, RCB only, or both).
    
    See [System Permissions for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_system_permissions_for_revenue_cloud.htm&language=en_US) for the exact list, organized by module and license (including Catalog permissions specific to Customer Community Plus).
7. Save your changes.
8. From the same detail page, go to Object Settings. For each object listed in [Object and Field Permissions for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_object_and_field_permissions_for_revenue_cloud.htm&language=en_US), click the object, click **Edit**, and set the object-level and field-level access shown in that table.
9. Save after each object.
10. From App Permissions, enable **Run Flows**, and save.

You now have a Permission Set scoped to the exact license and modules your external users need, without granting broad Read access across every Revenue Cloud object regardless of what's actually been purchased.