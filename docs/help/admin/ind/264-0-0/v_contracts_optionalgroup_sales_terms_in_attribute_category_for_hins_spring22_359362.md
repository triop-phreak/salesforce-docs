---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e99d77281e50c27bf9b39000f9c8d75b55e89df587fe63298d096c86fac34de
title: "Optional: Group Sales Terms in Attribute Category for HINS Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optionalgroup_sales_terms_in_attribute_category_for_hins_spring22_359362.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optionalgroup_sales_terms_in_attribute_category_for_hins_spring22_359362.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10dcea902c7c969a7f5afd2a8dcb93159e2c6b535e31acf6bea0a617b0376d11
description: You can group all your Sales Terms under one attribute category. This procedure is recommended if you want to keep all your sales contract terms under one attribute category for reporting purposes.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Group Sales Terms in Attribute Category for HINS Spring '22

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