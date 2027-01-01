---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 698535846c0ea6e09b49298d231a7207aa8433af2af80924912defa711a7ad7f
title: Verify Migrated Articles in Multiple Article Type Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_migration_verify_articles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_migration_verify_articles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83963208b5eda45d1732f1880fb9020cddcacb6549f7f4ba002926b35282796b
description: During Lightning Migration for Multiple Article Type orgs, each knowledge article is given a new ID when it becomes part of the standard Knowledge object. Use the old and new IDs to look at articles and verify that their contents and metadata have migrated properly. We recommend that Multiple Article Type orgs verify articles during the Lightning Knowledge Migration Tool’s Activation and Validation stages.
products:
  - Service Cloud
release: "264"
---
# Verify Migrated Articles in Multiple Article Type Orgs

During Lightning Migration for Multiple Article Type orgs, each knowledge article is given a new ID when it becomes part of the standard Knowledge object. Use the old and new IDs to look at articles and verify that their contents and metadata have migrated properly. We recommend that Multiple Article Type orgs verify articles during the Lightning Knowledge Migration Tool’s Activation and Validation stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Using either the new or old Article ID, you can look up the corresponding pre- and post-migration IDs for your articles. The MigratedToFromArticle field stores the old or new ID based on which article you view: In the old article, the MigratedToFromArticle column shows the new Lightning Knowledge article ID, and vice versa.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip In Single Article Type migrations, the individual articles aren’t migrated, and the Article ID stays the same. The MigratedToFromArticle column remains empty.

## Considerations for Verifying Migrated Articles

In the Activation stage, Lightning Knowledge is not yet enabled. That means you can only verify the articles in the Salesforce Classic interface until you accept the results and proceed to Validation.

The Article Number can change between the old and new knowledge base versions, but other metadata like the last modification date and selected channels matches.

To see all versions of a published article in Salesforce Classic, go to **Article Management** | **Published Articles**, and open an article. In Article Properties, click the Version hyperlink. In the Version History window, choose the version that you want to verify.

- **[Verify Migrated Articles in the Activation Stage](https://help.salesforce.com/s/articleView?id=service.knowledge_verify_articles_activation.htm&release=264.0.0&type=5)**  
    Verify articles during migration from Salesforce Classic to Lightning Knowledge. Verification steps are recommended for orgs with multiple article types.
- **[Verify Migrated Articles in the Validation Stage](https://help.salesforce.com/s/articleView?id=service.knowledge_verify_articles_validation.htm&release=264.0.0&type=5)**  
    After verifying the articles in the Activation stage, verify the articles again during the Validation stage of the Lightning Knowledge Migration Tool. During this stage, you verify the articles in Lightning Experience.