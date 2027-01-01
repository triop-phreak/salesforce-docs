---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fe05b14b344ab356786e7fe0760263b30f48c3565df8b40ecd1f4c0349c8609
title: Supplemental Order Creation Failures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_suppl_order_creation_failure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_suppl_order_creation_failure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbe08223e29cddf8cc930995678f3da58296db52ca67e957a3ead640bdbf96d8
description: Deleting orchestration item definitions while an inflight order is in progress causes an attempt to de-reference a null object error when creating a supplemental order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supplemental Order Creation Failures

Deleting orchestration item definitions while an inflight order is in progress causes an attempt to de-reference a null object error when creating a supplemental order.

Do not delete orchestration item, plan, or scenario definitions for inflight orders to avoid errors during supplemental order creation.

.