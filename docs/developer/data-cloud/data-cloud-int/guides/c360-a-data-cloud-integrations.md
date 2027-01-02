---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a077fd3bae0671d5ba4398a8cee6b461993dc0e7249f7346b073bdcb3d6a07d
title: Connect to Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-data-cloud-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45b434e5ad1d90cde20d83b15d5896e78cfff8821e2d8d7e28337c9df674d2c5
products:
  - Data 360
---
# Connect to Data 360
An organization's data isn’t all in Salesforce. Orders sit in a commerce platform, usage in a data warehouse, tickets in a help desk platform, and behavior on a website. When that data stays separate, a service agent sees only part of the story, a segment misses key signals, and an Agentforce action responds to stale or incomplete information. Connectors bridge these gaps. They bring each data or content source into Data 360, or query it in place, and map it to one data model. Every Salesforce app and agent can then work from a unified understanding of the customer, which supports faster, more accurate decisions and actions. 

This topic gives an overview of how Data 360 connects to your data and content sources, and the decisions to make before you create a connector. To check a connector's direction, data type, and method, see [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html).

**note:** As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Learn about how data is ingested, connected, and integrated with Data 360 through connectors, connector services, integrations, enterprise data, and strategic partners.

## Provide Context to Salesforce Apps 

Connectors make Data 360 the unified data layer behind every Salesforce app and every cloud your business runs on. On their own, Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, and Agentforce each hold a partial view of a customer. Data 360 connectors bring in data from other Salesforce clouds and orgs and from third-party systems. Examples include customer data from your Salesforce org, product usage from a data warehouse, purchase history from an ecommerce platform, and support tickets from a third-party help desk. Data 360 then harmonizes the data into standard data model objects (DMOs).

With the data unified:

- Sales Cloud and Service Cloud surface a more complete customer profile in the console, so reps don't lose time checking other systems.
- Marketing Cloud and Agentforce build segments and personalize outreach by using signals that originated outside Salesforce.
- Agentforce actions and prompts ground their responses in your unified data, which provides full customer context instead of stale or partial records.

Connectors do more than move data. They build the context layer that Salesforce apps and other clouds query, so every product acts on the same understanding of a customer, account, or asset instead of a fragmented one. 

## Data In: Data Sources

Incoming data gives Data 360 something to unify. Every connector that supports Data In pulls context from a system that Salesforce apps otherwise can't see: product telemetry in a warehouse, purchase history in an ecommerce platform, support tickets in a third-party help desk, or clickstream events from a website or mobile app. None of that data is native or useful to Sales Cloud, Service Cloud, Marketing Cloud, or Agentforce until it's mapped into Data 360's standard DMOs and resolved to the right customer, account, or asset.

You can bring in data by using ingestion or Zero Copy federation. The choice affects storage, freshness, and cost.

### Ingestion 

The connector copies data into Data 360. How that copy happens depends on who or what triggers it:

Ingestion Type:

- **On Demand (Push)**: The source system initiates the transfer whenever it has new content to send. For example, a CMS pushes published docs to a Data 360 staging area as soon as an author saves. Data 360 doesn't poll or query the source. It waits to receive what's pushed. Connectors that use this method require a staging area.
- **On Schedule (Batch)**: Data 360 pulls data from the source on a recurring cadence that you configure, such as a nightly sync from a data warehouse.
- **Incremental (Streaming)**: Data 360 ingests only new or changed records as they occur. This process keeps the unified profile current without waiting for a full batch cycle.

Federated Ingestion and Private Connection:

- **Zero-Copy Query or File Federation**: Data 360 queries the data where it actually lives, such as, in Snowflake, Databricks, or Amazon Redshift, or Google BigQuery, without copying it. Salesforce apps can reference the data as if it were local.
- **Private Connect**: Private Connect connects Data 360 to a platform over a private network route instead of the public internet. Private Connect integrations are available for Amazon MSK, Amazon Redshift, Databricks, Snowflake, and Google BigQuery.

#### Choose a Method

- Any of the ingestion methods when you need the data harmonized, unified, and queryable alongside Salesforce data, whether it arrives by push, on a schedule, or continuously. 
- Zero Copy or Query Federation when data is large, changes constantly, or stays in a system of record for governance or cost reasons, but you want Salesforce apps to reference it as if it were local.you must query supported external data without ingesting it. 
- Private Connect when you want no data to enter the public internet. 

For examples, see [Use Cases](https://developer.salesforce.com/#use-cases). To understand supported use cases and requirements for the specific connectors, see [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html).

## Data Out: Data Targets and Data Shares

Outgoing data makes the unified profile useful to systems outside Salesforce. After Data 360 harmonizes, resolves, and segments the data, you can deliver a segment, a calculated insight, or a DMO to the place where your business acts on it. Examples include an ad platform, a warehouse, an SFTP target, or a partner's data platform.
You send data out in one of two ways:

- Activation: Data 360 sends a segment or a DMO to an activation target. For example, Data 360 can send an audience to Amazon Ads or Google Ads, or drop files at an SFTP endpoint for a downstream system to use.
- Data Share: A collection of data lake objects (DLOs), DMOs, and calculated insight objects (CIOs) that a target platform can query without Data 360 moving the data out. For example, you can share a DMO with a partner's Snowflake environment. The partner queries it in place instead of receiving a file export.

The unification work in Data 360 also supports other clouds and tools, which can act in the same context.

## Bidirectional

Connectors differ by direction. Some bring data into Data 360, some send data out, and some support both. Some connectors, such as Amazon S3 and Snowflake, support both directions. One connection can bring external data into Data 360 and send Data 360's output back out, so one integration serves as both an ingestion path and a delivery path.

**note:** Each direction needs different permissions. Consider creating one connector per direction.

To check a connector's direction, see [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html).

## Decisions to Make Before You Create a Connection

- **Direction**: Do you need to bring data in, send data out, or both? If both, decide whether to use one connection for both directions or one connection per direction.
- **Data In method**: Do you need to copy the data (ingestion) or query it in place (Zero Copy)? If you copy it, decide whether it arrives by push, on a schedule, or continuously.
- **Network path**: Does your security policy require a private network route? If so, confirm that Private Connect is available for your platform.
- **Permissions**: Which permission(s) does each direction require?

## Examples of Solutions

Cross-product solutions, see [Data 360 Cross-Product Solutions](https://help.salesforce.com/s/articleView?id=data.c360_a_solutions.htm&type=5) or the [Agentic Enterprise Solutions Developer Center](https://developer.salesforce.com/developer-centers/agentic-enterprise-solutions).

### Cross-Product Solutions Examples

* [Enrich Your Org with 360 Data And Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&language=en_US&type=5)
* [Activate Marketing Cloud Data Extensions to Paid Media Channels](https://help.salesforce.com/s/articleView?id=data.c360_a_mce_migration.htm&type=5)
* [Ingest Google Analytics Data into Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_google_analytics_data_into_datacloud.htm&language=en_US&type=5)

### Agentic Enterprise Solutions Examples

* [Accelerate loan prequalification with intelligent document processing](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-loan-agent-hp.html)
* [Turn resumes into structured, actionable candidate data](https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-automate-resume-processing-hp.html)
* [Ground Agentforce in trusted content from your website](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-ground-agentforce-on-website.html)

## Get Started

Choose a connector from [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html) and follow the directions. 
If you’re connecting to Marketing Cloud, take a look at the [Marketing Intelligence Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mi-integrations.html) for the solution that best suits your needs. 
For additional help on connectors you can look at [Connector Services](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-connector-services.html). 
For training, see the [Data 360 Connectors and Integrations](https://trailhead.salesforce.com/content/learn/modules/data-cloud-connectors-and-integrations) in Trailhead.
