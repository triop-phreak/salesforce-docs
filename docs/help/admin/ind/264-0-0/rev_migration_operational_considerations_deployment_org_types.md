---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 759bcfe59763147285a02fd8be0c68323e63221e1af624f5b55cd81923eb8aa7
title: Determine Your Deployment Model and Org Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_operational_considerations_deployment_org_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_deployment_org_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06fba7e5069a0d234dd5ee952cbac9bd8eb7b119926ba79ec359e19c3a5d06b8
description: Where you deploy Revenue Cloud is part of your company's broader strategy for the Salesforce Platform, not just a migration decision. Many companies run multiple Salesforce clouds, including Sales Cloud, Service Cloud, Experience Cloud, and Field Service. Determine the Salesforce org in which you want Revenue Cloud to deploy within that wider context rather than in isolation. If your company has a defined Salesforce org strategy, such as a plan to consolidate clouds into a single org or a deliberate multi-org model by region or business unit, align the Revenue Cloud deployment decision to that strategy. Involve your Salesforce account executive and platform architect early in this conversation, as the decision has implications beyond the migration from CPQ to Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Determine Your Deployment Model and Org Strategy

Where you deploy Revenue Cloud is part of your company's broader strategy for the Salesforce Platform, not just a migration decision. Many companies run multiple Salesforce clouds, including Sales Cloud, Service Cloud, Experience Cloud, and Field Service. Determine the Salesforce org in which you want Revenue Cloud to deploy within that wider context rather than in isolation. If your company has a defined Salesforce org strategy, such as a plan to consolidate clouds into a single org or a deliberate multi-org model by region or business unit, align the Revenue Cloud deployment decision to that strategy. Involve your Salesforce account executive and platform architect early in this conversation, as the decision has implications beyond the migration from CPQ to Revenue Cloud.

## Deploying Revenue Cloud in a New Salesforce Org

Some companies use the migration from CPQ to Revenue Cloud as an opportunity to establish a new Salesforce org, whether as part of a broader org consolidation plan, a regional or legal entity separation, or to start with a clean architecture. If you are considering this approach, make the decision as part of your overall Salesforce org strategy rather than as a migration-specific choice. Deploying Revenue Cloud in a different org affects every Salesforce cloud your business runs. Integrations, user management, data sharing, reporting, and licensing all need to be evaluated together.

If your Salesforce strategy requires Revenue Cloud to live in a new org or an existing org that already hosts other Salesforce clouds, keep these considerations in mind.

- Redesign your product catalog and pricing in Revenue Cloud. If you prefer to retain your existing CPQ data, migrate this data, including the product catalog, pricing, assets, and subscriptions, from the source CPQ org to the target org. See [Migrate Product Data](https://help.salesforce.com/s/articleView?id=ind.rev_product_migration.htm&release=264.0.0&type=5 "Migrating your product catalog from Salesforce CPQ to Revenue Cloud is more than a data transfer. It's an architectural evolution from a metadata-heavy configuration to an attribute-driven model. By transitioning to Revenue Cloud, you can eliminate catalog bloat, simplify bundle maintenance, and decouple how a product is defined from how it is sold.") and [Migrate Asset Data](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&release=264.0.0&type=5 "Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.").
- Integrations, users, profiles, and org-level configuration must either be rebuilt in the target org or migrated from the source to the target org.
- Standard objects such as Account, Contact, and Product2 should be present in the target org. Decide whether to migrate these from the CPQ org, source them from another Salesforce org, or set them up afresh.
- If the target org already hosts other Salesforce clouds such as Sales Cloud or Service Cloud, assess how Revenue Cloud data and processes will interact with those existing deployments, particularly shared objects, reporting, and user experience.

Engage your Salesforce account executive before committing to this approach. They can help assess whether a separate org aligns with Salesforce's recommended architecture for your cloud portfolio and connect you with the right platform and solution architects to support the design.

## Deploying Revenue Cloud in an Existing Salesforce Org

For most companies, deploying Revenue Cloud in an existing Salesforce org is the most straightforward approach. CPQ and Revenue Cloud coexist in the same Salesforce org during the transition, and shared standard objects such as Product2, PricebookEntry, and Account are immediately available to both systems without migration.

- Integrations, users, profiles, and permission sets are already in place and do not need to be rebuilt.
- Shared standard objects require a clear governance model during the coexistence period. For more details, see the Plan for Operating Across Two Systems section of this topic.
- This approach works best for companies where the existing org is well-governed, integrations are stable, and the broader strategy for the Salesforce Platform does not require restructuring of the org.

We don’t recommend deploying Revenue Cloud in an existing org that carries technical debt because it impacts performance, usability, and other aspects.

See [Coexistence of Revenue Cloud with Salesforce CPQ](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_cpq_package.htm&release=264.0.0&type=5 "Revenue Cloud and Salesforce CPQ can coexist in a Salesforce org that has both Revenue Cloud and Salesforce CPQ provisioned. This coexistence is applicable for Salesforce orgs with the Revenue Cloud Advanced license.").

## Sandbox Approach by Deployment Model

Follow the relevant sandbox approach based on your deployment model.

- Same org: Enable Revenue Cloud permission set licenses within a full-copy sandbox of the existing org. This approach supports coexistence testing with real data and confirms how shared objects behave with both the systems active.
- Different org: Create a sandbox of the target org for configuration and User Acceptance Testing (UAT). Use a sandbox of the source CPQ org as the data source for migration testing. Run migrations from the CPQ sandbox into the Revenue Cloud sandbox to validate the end-to-end process before any production activity.