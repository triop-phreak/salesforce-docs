---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd533317c18b16b7ddd18eb542149b4acd8dc789cd36219d3d9bd1e57148ef25
title: Considerations for Migrating Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_decision_table_migration_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18f1b4ef4119010e71403cc3ac47bb14fb14370ad31898e582a34dbaf53b828
description: Before you plan to migrate a decision table from a source org to a target org, review the migration considerations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Migrating Decision Tables

Before you plan to migrate a decision table from a source org to a target org, review the migration considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important If you use custom fields in your decision table, you can’t migrate the table from one Salesforce org to another using Package Manager in a single step.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Before deploying changes to the metadata of a decision table in an org where the decision table already exists, you must deactivate the decision table in the target org. Ensure that you use separate deployment steps to remove a decision table parameter, and activate the decision table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note After you upload a CSV file to a CSV-based decision table in the target org, you can't deploy changes to the metadata of that decision table.

Here’s how you can migrate decision tables that use custom fields:

- First, migrate the custom fields in your decision table to the target org by using Package Manager.
- Next, verify that the custom fields are present in the target org.
- Finally, migrate the decision table by using Package Manager.