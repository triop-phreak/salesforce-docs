---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4831e7cd2b372aa4513fe18e9307230400fcace0036c774d40f88e06263e9f2d
title: Suppressing Synchronization Check Before Submitting an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_suppressing_synchronization_check_before_submitting_an_order_230999.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_suppressing_synchronization_check_before_submitting_an_order_230999.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7251c22bd3a318e8b2796f24a46b1e188493e3e94fdb6a79ce00817077715740
description: Whenever any EPC configurations are changed, the changes must be synchronized with Order Management Plus to avoid unexpected results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Suppressing Synchronization Check Before Submitting an Order

Whenever any EPC configurations are changed, the changes must be synchronized with Order Management Plus to avoid unexpected results.

To relax this requirement and be able to submit orders to Order Management Plus even with EPC being out of sync, you can use the RelaxSyncReqs setting:

1. Click Setup.
2. Enter Custom settings in the Quick Find/Search field.
3. In the search results, click **Custom Settings**. The Custom settings screen appears.
4. Scroll down and click XOMSetup.
5. Set RelaxSyncReqs to True.
    
    When the setting is set to true, no validation is performed on sync deltas upon order submission.
    
    If you keep the Order Management Plus Submit Order function synchronized with the catalog, wait one minute after catalog synchronization before submitting an order, because the catalog pod needs to inform other pods about the changes.