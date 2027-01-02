---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b32729d2932e0f3f504c3ad0d9b02f94444fb17e228ca68cc51b2e7a163422a0
title: Deployment Workflows and Sequence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-workflows-and-sequence.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-workflows-and-sequence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6447c42087908d40c84e153132bc55b49ac238d1854e8b62dbc279bba3f71bc
products:
  - Revenue Cloud
---

# Deployment Workflows and Sequence

A typical dev ops cycle involves managing test orgs, sandboxes, and a production org. Your deployment workflow can be a simple deployment of all setup and data from a development org to production. Or, it can be much more complex, involving multiple staging and testing orgs before any changes are sent to production.

Here's a diagram illustrating several potential deployment plans.

![Illustration for potential deployment plans](https://developer.salesforce.com/media/revenue-management/deployment_workflows.png)

## Full vs. Incremental Deployment

Deployments take two primary forms: full and incremental.

A full deployment involves migrating the entire set of relevant metadata such as objects, fields, classes, triggers, and potentially a significant volume of data from a source org. This ensures that the target org is a complete, synchronized replica of the source at that point in time.

Full deployments are best suited for initial setup, major releases, or when deploying to a completely new, or non-synced environment, such as the first deployment to a sandbox or staging org.

Incremental deployments are used for ongoing DevOps activities. They focus only on the specific metadata components and associated data records that have been created, modified, or deleted since the last successful deployment.

This incremental approach is faster, reduces deployment risk by minimizing the scope of changes, and is essential for maintaining business continuity in a live production environment. Critical to this process is a version control system to track and compare differences between environments, ensuring only the necessary "delta" is packaged and deployed.

Planning for incremental deployments requires change tracking, dependency analysis, and careful sequencing of data and metadata components to ensure that all prerequisites are met in the target environment.

## Deployment Sequence and Dependencies

The deployment process must navigate intricate dependencies involving both metadata and the data records themselves. For instance, before deploying the data records for an object, the necessary metadata must be in place first to ensure that the destination org is structurally prepared to receive the data.

Also, there are dependencies based on the record relationships. For example, if you're deploying a custom object with a lookup to the standard Account object, the Account records must be created first to satisfy the lookup relationship when the custom object's child records are subsequently inserted. You must also account for parent-child or master-detail relationships, requiring the parent record to be deployed before the child, to preserve referential integrity. Proper assessment and sequencing of these interdependent data and metadata components is vital to avoid validation errors and data corruption.

Sometimes, there are loops in the inter-relationships. For example, an object A depends on object B being deployed earlier, and object B depends on object A being deployed earlier. Let’s say object A goes first, then object B goes next. Because of circular dependencies, one has to redeploy object A a second time to ensure all the references are properly populated.

Here are a few deployment dependency examples.

-   The Product Specification Record Type must be deployed before you can insert any Product records.
-   The Attribute Based Adjustment Rule must be deployed before you can insert any Attribute Based Adjustment records.
-   Decision Tables (metadata records) must be deployed before deploying Pricing Recipes (metadata records).

**note:** For complete information on the required deployment sequence, see [Object Deployment Sequence](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-appendix-a.md) and [Metadata Deployment Reference](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-appendix-b.md).

## Limitations of Partial Copy Sandboxes

A Partial Copy sandbox often lacks the connected Revenue Management data that valid tests require. Don't treat a Partial Copy sandbox as production-like coverage for user acceptance testing (UAT).

A Partial Copy sandbox includes your org's metadata and a sample of records from each object that you select in a sandbox template. Salesforce also adds the objects that the selected objects require. Related records that a selected object doesn't require, such as records that an optional lookup field refers to, can be missing from the sandbox. Also, you can't select some Revenue Management objects in a sandbox template.

Revenue Management records depend on many related records. For example, to quote and price a single product, the sandbox needs records such as:

-   The product's attribute definitions, attribute picklists, and picklist values
-   The product classification and its parent classifications
-   The product's components and component groups, including the components of child bundles
-   Product selling models, price books, and price book entries
-   Qualification and disqualification rules
-   Price adjustment schedules and tiers

If the sample misses any of these records, tests in the sandbox can fail or return results that differ from production.

To get valid test coverage, use one of these approaches.

-   To run UAT and other production-like tests, use a Full sandbox. A Full sandbox can copy all your production records, so the relationships between the records stay intact.
-   To test in a Partial Copy sandbox or a Developer sandbox, deploy the complete set of related records and the metadata that the records depend on. Deploy the records and metadata in dependency order by using the Salesforce or third-party deployment tools that fit your use case. For the required order, see [Object Deployment Reference](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-appendix-a.md) and [Metadata Deployment Reference](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-appendix-b.md).

For more information about sandbox templates, see [Create or Edit Sandbox Templates](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_templates.htm) in Salesforce Help.

