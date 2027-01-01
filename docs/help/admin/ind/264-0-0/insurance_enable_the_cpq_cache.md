---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a91f53ef0c3fe461b8ec6c6d04f1e5bdeb122adf19092b99d2bdb04846f7817
title: Enable the CPQ Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enable_the_cpq_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enable_the_cpq_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6a626c0c3148ed3efde20001d93ed1b581c643e08bac7e8aeda7cae484efa0
description: To help your census rating flows run efficiently, enable the CPQ Cache after you enable the CPQPartition platform cache.
products:
  - Insurance
release: "264"
---
# Enable the CPQ Cache

To help your census rating flows run efficiently, enable the CPQ Cache after you enable the CPQPartition platform cache.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to CPQ Configuration Setup, click **Manage**.
3. Click **New**.
4. Enter these details, and then click **Save**.
    
     
    | Field | Value |
    | --- | --- |
    | Name | CacheEnabled |
    | Setup Value | true |