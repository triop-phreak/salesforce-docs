---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26f856d597faaa471b0253ac560b1a949ee060125a08ee6bf445cb1f3027fcb8
title: "Optional: Group Sales Terms in Attribute Category for HINS Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_optionalgroup_sales_terms_in_attribute_category_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_optionalgroup_sales_terms_in_attribute_category_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bb4d822d9299563591493762df765aefd5f9d92378a96a0c90197cca4e8f5e5
description: You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Group Sales Terms in Attribute Category for HINS Winter '23 and Later Releases

You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.

1. From Setup, in the **Quick Find** box, enter Custom.
2. Click **Custom Settings**.
3. Find Contract Management Configuration Setup and click **Manage** next to the name.
4. Click **New**.
5. Define the fields as follows:
    
     
    | Name | TermCategoryName |
    | --- | --- |
    | Setup Value | SalesTermCategory |
6. Click **Save**.