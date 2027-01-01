---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1720af85d989f3385ff42943646bb41d17aca15247392d97ffcefd16d878c66
title: Delete an Identity Resolution Ruleset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a79af9bf2c12bb659cc3b96cb122740ac539c849487561a83cd1b7e74f653bf9
description: Deleting a ruleset permanently removes all unified customer data, eliminates dependencies on data model objects, stops all processing of the ruleset, and deletes the history of previous runs. In some cases, it’s better to update the match or reconciliation rules instead of deleting the ruleset.
products:
  - Data 360
release: "264"
---
# Delete an Identity Resolution Ruleset

Deleting a ruleset permanently removes all unified customer data, eliminates dependencies on data model objects, stops all processing of the ruleset, and deletes the history of previous runs. In some cases, it’s better to update the match or reconciliation rules instead of deleting the ruleset.

Delete a ruleset from the Identity Resolution tab or the ruleset’s record home. Deletion takes up to 24 hours to complete.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning You can’t recover previous unification data after deleting a ruleset.

To keep the same ruleset name and ruleset ID and override existing data, update the ruleset instead of deleting it.