---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 628d04f16a3953c32f84b0f9627b8130088b0ac45bc38dcd7947057fe447cb8b
title: Redeploy Data Kits Containing Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_redeploy_datakit_containing_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_redeploy_datakit_containing_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d4d3614f5689a00d1ad0ec918ddd1ed1ab7a1f72c1b4fc5756919171f62aeb
description: Redeploy data kits that contain deployed data graphs without errors or setup interruptions. If a data graph hasn’t changed since its previous deployment, Data 360 leaves it unchanged and marks that part of the deployment as successful. This update ensures reliable, repeatable deployments, so deployment flows continue across repeated deployment attempts.
products:
  - Cross Cloud
release: "264"
---
# Redeploy Data Kits Containing Data Graphs

Redeploy data kits that contain deployed data graphs without errors or setup interruptions. If a data graph hasn’t changed since its previous deployment, Data 360 leaves it unchanged and marks that part of the deployment as successful. This update ensures reliable, repeatable deployments, so deployment flows continue across repeated deployment attempts.

**Where:** This change applies to Data 360 in Lightning Experience in Enterprise, Unlimited, and Developer editions.

**When:** This change is available starting in September 2026.

**Why:** Previously, redeploying a data kit failed when a data graph in the kit was already deployed and had no changes. Retrying the deployment could leave it in an unrecoverable error state. Data graph deployments are now idempotent: an unchanged, previously deployed data graph is treated as successfully deployed. As a result, the data kit redeployment succeeds.

**How:** No action is required. Redeploy the data kit as usual. Data 360 leaves previously deployed data graphs that have no changes unchanged and marks them as successful.

#### See Also

- [_Salesforce Help_: Redeploy a Data Kit When Its Data Graph Is Deployed](https://help.salesforce.com/s/articleView?id=data.c360_a_redeploy_datakit_for_dg.htm&language=en_US)