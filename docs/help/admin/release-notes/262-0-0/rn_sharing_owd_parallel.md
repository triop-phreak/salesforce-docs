---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6852e0c0f7657811c4ca2ea1413fbefafec3506654484f9d1ca855dc0472d0bc
title: Update Organization-Wide Defaults Quicker and More Reliably
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sharing_owd_parallel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_owd_parallel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 104fb456a075e13b1e01a37dfeefc73a04804e94133950004fa22379d035c6d3
description: To process changes to organization-wide defaults faster, related criteria-based sharing rules are now recalculated in parallel rather than sequentially. This improvement is most noticeable if you have many sharing rules. You can monitor the progress of the recalculation on the Background Jobs page.
products:
  - Cross Cloud
release: "262"
---
# Update Organization-Wide Defaults Quicker and More Reliably

To process changes to organization-wide defaults faster, related criteria-based sharing rules are now recalculated in parallel rather than sequentially. This improvement is most noticeable if you have many sharing rules. You can monitor the progress of the recalculation on the Background Jobs page.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, Developer, and Database.com editions.

#### See Also

- [_Salesforce Help_: Monitor Background Jobs](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_background_jobs.htm&language=en_US)