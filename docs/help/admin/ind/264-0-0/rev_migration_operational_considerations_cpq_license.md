---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ed6d401a1f151f46219eddc2a64e4d3111dca490867dd14b4d1ecf57efdfed4
title: Retain at Least One Active Salesforce CPQ License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_operational_considerations_cpq_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_cpq_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c70ac062c72f4a1c8bddbb328f7e3cd0c70cf6adef4629d6341af5f10a83236b
description: Retain at least one active CPQ license throughout the entire migration period in both production and any sandbox where Revenue Cloud is being configured or tested. Retaining the CPQ license ensures that the team can reference, validate against, or roll back to CPQ data when needed.
products:
  - Revenue Cloud
release: "264"
---
# Retain at Least One Active Salesforce CPQ License

Retain at least one active CPQ license throughout the entire migration period in both production and any sandbox where Revenue Cloud is being configured or tested. Retaining the CPQ license ensures that the team can reference, validate against, or roll back to CPQ data when needed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important If all active CPQ licenses are removed from a Salesforce org where migration is in progress, you lose access to all the Salesforce CPQ features, including historical CPQ data, configuration, and reports.

This requirement of retaining the CPQ license applies to these orgs.

- Production org: Retain a CPQ license for as long as CPQ data, such as quotes, subscriptions,and assets, is actively referenced by the business.
- Sandboxes used for migration or user acceptance testing: A CPQ-installed sandbox is required to test coexistence scenarios. A sandbox without a CPQ license can't be used for coexistence validation.
- Orgs used for integration testing: Any org where integration testing references CPQ objects requires an active CPQ package.