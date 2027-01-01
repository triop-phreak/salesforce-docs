---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: cc32ccb19c8c50a977d53c2911e55d8b2e9a790b0d9c92d691c9a7432684ccbf
title: Architecture Basics
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/fundamentals/guides/architecture-basics.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecture-basics.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 4b9a4148e95d49341fde04f2b042c85037a06e59db728dda4978ade311414f22
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2022-08-01T00:00:00Z
---
# Introduction

The Salesforce Customer 360 Platform provides a powerful [multitenant, metadata-driven architecture](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-multitenant-architecture) to every individual Salesforce tenant instance (aka ‘org’). This architecture basics document provides an overview of areas where the underlying architecture of the Salesforce Platform creates a key consideration for the architectures of solutions built on the platform.

There are three essential areas to understand when designing architectures on the Salesforce Platform:

- [Transactions](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecture-basics#transactions)
- [Metadata Versus Data](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecture-basics#metadata-versus-data)
- [Platform APIs](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecture-basics#platform-apis)

## Transactions

On the Salesforce Platform, a transaction can be instantiated by code execution and/or a database operation. A fundamental competency for architecting on Salesforce is understanding how the platform defines and controls transactions for tenants. In order to maintain resources for all tenants, Salesforce imposes limits upon every tenant, calculated on a per transaction and per org basis.

At the transactional level, Salesforce sets [governor and execution limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) to ensure individual instances of code execution and database transactions don’t monopolize shared compute resources. At the org-wide level, Salesforce sets limits based on [edition and feature type](https://help.salesforce.com/s/articleView?id=sf.overview_limits_general.htm&type=5). Org-wide limits also include a rolling calculation of API usage across all transactions in the org, which are subject to [API limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm).

Let's look more closely at two key parts of transactions on the Salesforce Platform: execution context and database manipulation.

### Execution Context

Salesforce calculates transactional limits based on a concept of [execution context](https://trailhead.salesforce.com/content/learn/modules/apex_basics_dotnet/execution_context). It is important to understand that for Salesforce applications, this is not exclusive to executions of custom code within a single Salesforce org. Execution context is based on the platform runtime engine, and all code available to the runtime engine for a particular tenant. This means custom code defined within a tenant’s org, code from packages installed with that org, as well as code contained within Salesforce platform services can all instantiate a transaction. The platform does distinguish between different kinds of Apex code and calculates governor limits based on those distinctions.

See the Apex developer’s guide for more about [Apex transaction limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

### Database Manipulation

When a transaction involves database manipulation, a built-in [order of execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm) prescribes how different parts of your org’s configuration and code will behave. A key to understanding how to correctly use the order of execution in your Salesforce applications is understanding the robust data integrity this behavior provides for your Salesforce applications.

<a href="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" target="_blank">
    <image style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" src="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" alt="Salesforce Order of Execution Diagram">
</a>

The platform exposes context variables for the state of database operations in the form of [trigger context variables](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_context_variables.htm). It is important to understand that these trigger context variables describe runtime states for all database transactions in Salesforce org—whether or not custom Apex Triggers have been defined within that org. They are available to declarative tools like Salesforce Flow.

In Salesforce, data is not committed (nor are data transactions finalized) until the final _after_ trigger behaviors described in the order of execution have completed successfully. This means that any fatal errors or disqualifying behaviors during a data transaction that occur in _before_ contexts or _after_ contexts will cause the platform to roll back all data operations within the transaction. Requested changes to record data are not committed to the database, and no post-commit logic is executed. (Apex does expose [database methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm) to allow for more granular control of savepoints and rollback behavior.)

A key anti-pattern to avoid in your Salesforce architecture is attempting to short cut or supersede the platform’s built-in order of execution behavior.

For a deeper look at the logic behind these built-in data integrity behaviors, see [Inside and Out: Transactions](https://engineering.salesforce.com/inside-and-out-transactions-b9535faa5924) on the Salesforce Engineering blog.

## Metadata Versus Data

When choosing how you customize and extend within a Salesforce org, it is important to understand what will be considered data and what will be considered metadata from the point of view of the Salesforce Platform. For a deep-dive into the underlying architecture behind this data/metadata distinction, in the [Platform Multitenant Architecture](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-multitenant-architecture#the-platform-data-layer) fundamentals doc.

This distinction will affect many aspects of the development lifecycle for your application, such as: whether or not an artifact will be copied over into [sandbox development environments](https://help.salesforce.com/s/articleView?id=sf.create_test_instance.htm&type=5), how it can be migrated to other environments, whether or not it can be part of a [package](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/sharing_apps.htm).

The table below offers a quick comparison of the performance of data vs. metadata as it relates to key parts of the application lifecycle:

<table>
    <tbody>
        <tr>
            <th scope="colgroup" colspan="1">Behavior</th>
            <th scope="colgroup" colspan="1">Data</th>
            <th scope="colgroup" colspan="1">Metadata</th>
        </tr>
        <tr>
            <td>Copied from production into sandbox environments</td>
            <td>No*</td>
            <td>Yes</td>
        </tr>
        <tr>
            <td>Migrate by Metadata API</td>
            <td>No</td>
            <td>Yes**</td>
        </tr>
        <tr>
            <td>Migrate by data load</td>
            <td>Yes</td>
            <td>No</td>
        </tr>
        <tr>
            <td>Can be included in packages</td>
            <td>No</td>
            <td>Yes**</td>
        </tr>
        <tr>
            <td>Counts against data storage limits</td>
            <td>Yes</td>
            <td>No</td>
        </tr>
        <tr>
         <td colspan="3">*Full copy and partial copy sandboxes allow for data replication from production.<br/>**Some metadata types are not available for use with the Metadata API and/or packages. You can find exceptions in the <a href=https://developer.salesforce.com/docs/metadata-coverage>Metadata Coverage Report</a>.</td>
        </tr>
    </tbody>
</table>

Sometimes this distinction is fairly obvious. For example, individual records in a Salesforce org are data. The various [sObjects](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SObjects.htm) in an org are metadata.

Distinctions can be more complex when it comes to org configuration features. A key example is [Custom Settings](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_customsettings.htm) vs [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=sf.custommetadatatypes_about.htm&type=5). Both of these features allow you to configure information in an org so that it is easily available at runtime, and can be manipulated and managed in ways that are similar to database records. Both features are intended to allow for loosely coupled, highly flexible design patterns in code and automation. However, Custom Settings are stored in an org as data and Custom Metadata Types are stored as metadata.

You can determine if something is metadata by seeing if it appears in the [Metadata Coverage Report](https://developer.salesforce.com/docs/metadata-coverage). This report will also tell you about key development and deployment behaviors for a particular type of metadata.

## Platform APIs

There are many [Salesforce Platform APIs](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5). Salesforce Platform APIs support different data formats and protocols, various operation types and timings. Some APIs allow you to interact with the data in a Salesforce org, while others support interactions with the metadata in a given org. Some APIs are built specifically to handle [large transaction volumes](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm), others are not. Salesforce updates the version number for _all_ Salesforce Platform APIs with every release.

A key part of sound application architecture is making sure application developers [use the correct API](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5) (and API version) for a given use case. You will need to consider the built-in [API limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) for your Salesforce orgs, many of which are determined by edition and feature activation. The Salesforce Platform APIs support [backwards compatible](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_support_policy.htm) usage, which means implementations with a particular version should perform with stability and consistency, even as new API versions are released. If you want to incorporate new or changed functionality from a new API version, you may need to refactor your app before upgrading references to the new API version.

The many different Salesforce Platform APIs, along with the speed of Salesforce API versions, adds significant complexity to the lifecycle of any applications that use Salesforce APIs. You will need to plan for regular evaluations of the Salesforce Platform API references in your applications and prioritize planned API maintenance cycles to keep applications running predictably and properly.
