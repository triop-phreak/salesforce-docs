---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e4c22e288eba89ef81b0c56f5a3c11e5a4db191201bb239dd8dbadcef7c48a72
title: Data 360 Architecture
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/fundamentals/guides/data-360-architecture.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-360-architecture.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f16afdb7cc64e56778d50ac910d02ac95fccdf557c2978a3b27d6b415aa5073a
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2026-12-01T00:00:00Z
---
## About This Guide

This guide is for enterprise architects and CTOs who build on Data 360 or are deciding whether to. It covers the architecture decisions that come up when Data 360 is part of an enterprise system, such as how to organize and connect data, how to secure and govern it, how to unify and activate it, and how to supply it to agents. Where Data 360 internals affect a decision, the guide explains them. It also summarizes the areas where Data 360 differs most from other platforms: interoperability with existing data platforms, multi-org strategy, security, governance and privacy, real-time activation, and data clean rooms. Several sections link to dedicated guides for further details.

Many data platforms are now describing their role in terms of AI agents, and the data they hold is becoming the context that agents act on. Unlike dashboards and reports, agents need more than rows and tables. They need a unified, governed view of the customer, assembled at the moment they reason, along with the signals and meaning that make that view useful. This guide describes how Data 360 supplies that trusted context: identity resolution, real-time signals, semantic meaning, governed retrieval, and agent memory.

## Design Principles

Salesforce Data 360 is built on a core set of principles that turn enterprise data into operational, trusted context, available in real time.

* **Openness and Interoperability**: Built for multi-cloud ecosystems. Federates with major cloud data platforms without duplication, which extends Customer 360 while preserving existing investments. Supports hosted Model Context Protocol (MCP) servers enabling headless, API-first integration.
* **Storage-Compute Separation**: Scales storage and processing (batch, streaming, and interactive) independently, which delivers elasticity and efficiency for high-volume, high-performance workloads.
* **Multi-Modal Storage and Processing**: Supports both structured and various unstructured data types such as text, images, audio, and video. Provides efficient storage, real-time and batch processing, extensible indexing, unified search, querying and analysis.
* **Metadata-Driven Design**: Applications are defined by metadata instead of by code. Metadata is treated as a first-class asset, which enables unified governance, flexibility, and deep integration into the Salesforce platform.
* **Real-Time Hybrid Processing**: Lets you query and unify data from both ingested sources and zero-copy federated sources. Doing so lets you combine operational data with large-scale historical or analytical datasets without copying them into Data 360.
* **Intelligent and Active Data**: Continuously ingests, analyzes, and pushes insights directly into business workflows. Powers no-code, low-code, pro-code, and AI-driven automation with the most current context.
* **Governance and Privacy by Design**: Lineage, access control, residency, and data encryption are built in.
* **One-to-Many Tenancy**: A single Data 360 org can serve multiple Salesforce orgs. Data Cloud One companion connections sync unified data back to each connected org, so every org works from the same customer view.
* **Cloud Provider Abstraction**: Data 360 runs on [Hyperforce](https://help.salesforce.com/s/articleView?id=000356459&type=1), the Salesforce infrastructure for the public cloud. Hyperforce runs on public cloud providers such as AWS, and Salesforce manages which provider hosts your infrastructure. Hyperforce is defined and managed as code. It provides scalability, no downtime for standard releases, and a choice of region for data residency.

Data 360 does not replace existing enterprise investments. It turns the data you already have into trusted, governed, and actionable context for real-time, AI-driven engagement.

## Data 360 Components in Action: Supporting an Agent

This figure illustrates the Data 360 Reference Architecture:

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-reference-architecture.png" alt="Data 360 reference architecture: sources, Home Org tiers, agents and models, and activation, with nine decision points.">

Consider this scenario. A retailer deploys an Agentforce service agent to resolve customer service issues across voice and messaging channels, and the agent draws its context from Data 360 instead of gathering it itself.

Data 360 performs these scheduled steps to prepare context for the agent to use:

* Ingesting structured customer, order, and case data from CRM and storing it in the data lake
* Processing unstructured data such as product documentation, return and warranty policies, and help articles
* Federating data from external platforms and warehouses such as Snowflake, BigQuery, and Databricks (for example, order history and billing records)

Data 360 then transforms and models the ingested and federated data and builds a profile data graph.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-reference-architecture-agent.png" alt="The Data 360 reference architecture with markers A through F tracing the agent scenario.">

Each time a customer contacts the agent, these actions are performed (A–F in the figure).

**A.** A customer contacts the agent on any channel. Data 360 matches the customer to their unified profile, and the profile is pulled into the real-time layer, which begins a session. The agent starts the conversation already knowing who the customer is, what they own, and what happened on their last few contacts, whichever channel those were on.

**B.** The customer describes the problem, for example a late order or a product that isn't working.

**C.** If the agent is set up to accept file uploads, a customer can upload a screenshot, receipt, or PDF. Salesforce Files stores the file, and the agent can send it to the LLM to answer questions about it or add it to a Salesforce record.

**D.** The agent retrieves the context it needs using Data 360 query and hybrid search over the profile, the order data, and the pre-created indexes of policies and help content. It searches for facts relevant to the customer's question (this customer's order, the applicable return policy) instead of every record Data 360 holds.

**E.** The agent responds to the customer, grounded in that context. If the case requires a service rep, the agent hands it off to the rep with the unified profile, the retrieved context, and the conversation so far. The customer doesn't have to repeat anything.

**F.** Data 360 captures and stores the interaction.

## Data 360 in the AIforce Architecture

AIforce is how Salesforce looks to an AI agent: the products, APIs, and data that an agent can call.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-aiforce.png" alt="Agent clients above an AIforce layer, Customer 360 clouds, and Data 360, with model providers below.">

Data 360 is the foundation layer in the AIforce architecture, supplying trusted context to agentic, analytics, and AI workloads on the Salesforce platform.

## Storage and Organization

This section covers where Data 360 keeps data and how that data is organized for use. It starts with storage, then the data model layers built on it, and ends with Compute Fabric, which runs work across both.

### Data 360 Storage

Data 360 stores data in two tiers: the lakehouse and real-time storage. The lakehouse holds data for long-term persistence in open formats, and scheduled processing such as segments and calculated insights runs against it, so those results refresh on their own schedules rather than in real time. Real-Time Storage is optimized for low-latency access to the data that real-time and agentic experiences need. Which tier a workload uses sets the freshness and response times you can design for.

#### Lakehouse

Data 360 features a native lakehouse architecture based on Iceberg/Parquet, designed to handle large-scale data management and processing for batch, streaming, and real-time scenarios across both structured and unstructured data for AI and analytics applications. Data 360 adds semantic layers on top of the open table format.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-lakehouse-unified-metadata-layer.png" alt="Lakehouse: a Unified Metadata Layer over Iceberg and Parquet, with federated access to Snowflake, BigQuery, and Databricks.">

#### Real-Time Storage

To support real-time analytics and agentic applications, Data 360 augments the Lakehouse big data storage with Low Latency Store. Data 360 Real-Time Layer processes real-time signals and engagement data in memory. Because memory capacity is limited, not all data fits, and processing may not stay real-time. Data 360 adds a low latency store to remove such limitations and enable scalable real-time processing.

The low latency store is a petabyte scale NVMe solid-state drive (SSD) storage layer on the Lakehouse. Not all data needs to be kept in the low latency store. It is a durable cache. Most data eventually makes it to the Lakehouse for long term persistence. In-session data in the real-time layer can be flushed to the low latency store for subsequent fast access. For example, in an agentic conversation, recent messages can be processed in memory, and older messages can be flushed to the low latency store. If a previous conversation is required, it can be accessed within a few milliseconds from the low latency store. NVMe based storage allows for large amounts of data to be stored and accessed at millisecond latencies.

In addition, data from Lakehouse that is required for real-time processing or to augment real-time experiences is fetched and kept in the low latency store. For example, customer Profile Context is pre-fetched or brought from the Lakehouse and cached in the low latency store. Any Lakehouse objects and other objects required for real-time processing during a session can be cached in the low latency store too. With record caching turned on in a real-time data graph, profile data for recently active known visitors stays in the real-time layer, so in-session personalization doesn't wait on a fetch from the Lakehouse.

Together, these layers form a three-tier storage hierarchy: memory, NVMe SSD, and Lakehouse cloud storage.

### Data Organization

Data 360 standardizes, harmonizes, and activates all customer data, structured and unstructured, through a lifecycle that turns raw input into a unified, current data model. The lifecycle runs from raw ingested data through Data Lake Objects (DLOs) to Data Model Objects (DMOs), with Semantic Data Models built on top and data spaces containing all of it.

The definitions of the objects in this lifecycle, such as DLOs and DMOs, are designed, modeled, and stored as Salesforce metadata, so all Salesforce applications can use them immediately. The metadata is stored in a fully ACID-compliant relational database management system (RDBMS).

#### Raw Ingested Data and Initial Transformations

The lifecycle begins with raw data ingested as-is from source systems, including CRM, Marketing platforms, files, and other external inputs. Data 360 handles both full data loads and continuous change events (deltas), merging incoming updates with persisted data to maintain an always-current state. To establish a baseline level of data quality from the outset, inline transformations, such as trimming whitespace, normalizing values, and field concatenation, are applied immediately during ingestion. These operations ensure data meets a minimum cleanliness standard before any deeper processing or modeling.

#### Data Lake Objects (DLOs): The Persistent Layer

Data Lake Objects form the core persistent storage layer within Data 360, the long-term repository for all customer information, regardless of origin. They store clean, transformed data from ingestion, federation, and processing pipelines in a consistent, queryable, and governable form, which gives downstream harmonization, analytics, and AI workloads a stable foundation to build on.

When you create a data stream, you assign its data one of three categories, each designed to capture a different kind of customer data (unstructured file DLOs use a separate category):

* **Engagement DLOs** capture behavioral and interaction data, such as clicks, transactions, campaign responses, and other signals generated through customer touchpoints. These objects provide the time-series activity history that powers segmentation, journey analytics, and real-time personalization.
* **Profile DLOs** store data about individuals and accounts, such as contacts and accounts sourced from CRM and other systems of record. Profile DLOs form the backbone of unified customer identity within Data 360.
* **Other DLOs** hold data that doesn't fit the profile or engagement categories, such as product catalogs or geographic hierarchies.

Beyond ingested source data, advanced transformations, including joins, aggregations, and calculated insights, can be applied to source DLOs to produce derived DLOs: highly curated datasets tailored for specific analytics, AI, or activation use cases. Data made available through Zero Copy Data Federation is also represented directly as DLOs, so externally managed data can participate in the same unified model without duplication.

Not all customer-relevant data arrives in structured form. For unstructured content (such as text, media, and documents), Data 360 extracts and persists its structured metadata in specialized objects called Unstructured Data Lake Objects (UDLOs). These objects function as directory tables, providing a map to the physical location and context of unstructured assets. You can relate that metadata to the rest of the structured customer data model, which enables unified querying and harmonization across content types.

You can relate UDLO metadata to the rest of your structured customer data, so queries can combine structured profile context with unstructured document context.

#### Data Model Objects (DMOs): The Harmonized Layer

The Data Model Object layer is the final, harmonized, structured representation of customer data. DMOs map raw and processed data from DLOs (source, derived, and unstructured metadata DLOs) to the standard Customer 360 Data Model, which gives the platform a consistent, platform-native view of customer information. This harmonization step turns disparate, multi-source data into one coherent model that the rest of the platform builds on.

The DMO layer is the single source of truth for customer data. Unified profile creation, segmentation, and activation across the Salesforce ecosystem all draw on it, so every product and team works from the same model.

Standard DMOs are defined as Schema Interfaces built directly into the platform.

To further reduce the complexity of setting up and maintaining this layer, Data 360 includes an ML-driven Auto Mapping feature that recommends appropriate DMOs and field-level mappings for selected DLOs. The pre-trained MPNet model considers field names, synonyms, and data type compatibility, which reduces manual mapping effort and helps prevent incorrect DMO selection.

#### Semantic Data Models

The SSOT objects in the DMO layer form the basis for Semantic Data Models (SDMs) and other curated, application-specific models. An SDM is a business-friendly abstraction layer that maps raw data to business concepts such as customers, revenue, and engagement scores. It lets human analysts in Tableau Next and Agentforce agents query data in natural language, using consistent definitions. This open semantic query API layer powers application-specific analytics.

#### Data Space: The Logical Container

A data space is the fundamental logical container for organizing all data and metadata within Data 360, including all DLOs (structured and unstructured) and DMOs. Data spaces offer a secure, isolated environment for data processing and modeling.

Data spaces act as logical and governance boundaries, enabling internal multitenancy by separating data for distinct entities such as business units, regions, or brands while maintaining enterprise-wide visibility, lineage, and compliance. They also serve as the basis for defining coarse-grained access control. For example, a large enterprise may create a separate data space for each subsidiary company within the Salesforce org.

Isolation within data spaces is enforced at multiple layers of the platform:

* **Data-level isolation**: Data spaces segregate data, metadata, and processes by brand, region, or department, so users see and work on data only in the context of their own data space. You can add the same DLO to more than one data space, with different filters in each, to split its records. Users with View All Records or Modify All Records can still query data-space-aware objects without being assigned to the data space.
* **Access control integration**: Permission sets are natively tied to data spaces, allowing control over read, write, and administrative operations. These controls ensure that only authorized users and services can access objects, insights, and activations within a data space.

Integrating data space boundaries with the Data 360 security and governance architecture lets you implement both centralized and decentralized governance strategies while maintaining consistency across multiple clouds and business domains.

Data 360 supports all sandbox types for building, testing, and deploying configurations, but a Data 360 sandbox contains only metadata: data isn't replicated, even in Partial Copy and Full Copy sandboxes. Within a sandbox, a local data kit deployment replicates Data 360 metadata across data spaces. To move configurations from sandbox to production, use a DevOps data kit, deployed with a change set or the Salesforce command-line interface (CLI).

### Compute Fabric

The compute fabric is the layer that manages and executes all big data workloads in Data 360. It offers one cloud-agnostic interface for submitting and managing data jobs, which hides the underlying cloud infrastructure. It has built-in resilience (automatic failure handling, retries, and dynamic load balancing), so workloads run reliably without manual intervention.

Security covers TLS, public key infrastructure (PKI), identity and access management (IAM) isolation, and automated patching. The compute fabric also supports multitenancy, enforcing Data 360 tenancy boundaries and resource separation. To meet security and compliance requirements, it enforces Salesforce-certified machine images, manages service-specific IAM roles, and enforces encryption in transit and at rest.

Usage and cost tracking is built in: cluster utilization and costs can be segmented by service for accurate accounting. Digital Wallet supports custom consumption tags, so you can track consumption by your own categories, such as department or cost center, for cost attribution and internal chargebacks.

## Connecting and Preparing Data

This section covers how data gets into Data 360 and how it is prepared once it arrives. It starts with connectors and transforms, then ends with Zero Copy Data Federation and Data Sharing, which reach data without moving it.

### Connect, Ingest, and Prepare

Data 360 provides native ingestion support for Salesforce products. For external sources, it provides extensive connectivity through over 270 connectors, APIs, SDKs, and MuleSoft. Data 360 takes an ELT-first (extract, load, then transform) approach, which makes ingested data available quickly and leaves transformation flexible downstream. Data 360 features zero-copy federation, which enables business intelligence (BI) and analytics without data duplication. A Connector Hub makes browsing and searching for all Data 360 connectors easier.

#### Data 360 Connector Framework

The Data 360 Connector Framework (DCF) is the foundation for Data 360 connectivity. It supports ingestion (batch), federation (zero-copy), and egress and activation through one architecture. DCF defines the standards for building and managing connectors, from the UI for setup and administration to metadata persistence, data extraction, and delivery into the Lakehouse or via live queries against external sources. Every connector follows the same approach, so extensibility, reliability, and secure integration stay consistent across connector types.

DCF also supports private connectivity options (such as private links, VPNs, and secure tunnels) to keep data secure and compliant when connecting to customer or partner environments.

#### Data 360 Connectors

Data 360 provides connectivity to a broad range of data sources, supporting both native Salesforce products and many external systems. This connectivity unifies siloed enterprise data and enables AI/ML, advanced analytics, real-time user activations, and agentic applications.

Data 360 offers over 270 connectors natively or through MuleSoft, APIs, and SDKs to support its end-to-end data pipeline capabilities with batch, streaming, or real-time ingestion. These connectors can be broadly categorized by the type of source system they integrate.

##### Salesforce Native Connectors

These connectors provide native data flow from Salesforce products. Examples include connectors for Salesforce CRM, Data Cloud One, Marketing Cloud Engagement, Marketing Cloud Account Engagement, and B2C Commerce. The CRM Connector is the primary bridge from the CRM system of record. It runs full and incremental refreshes on a set schedule, so the data layer stays current with CRM. For the detailed CRM ingestion patterns and stream customization, see the dedicated [Data 360 Integration Patterns guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_integration_patterns_and_practices.html#bulk-data-ingestion-from-salesforce-clouds).

##### External Applications and SaaS

Connectors for various business applications and cloud services allow data ingestion from external software platforms.

Examples include Adobe Marketo Engage, Microsoft Dynamics 365, Mailchimp, Microsoft Fabric, and Airtable.

##### Databases and Data Warehouses

Data 360 connects to many relational and cloud-based data storage platforms.

Examples include Amazon Redshift, Amazon DynamoDB, Amazon Relational Database Service (RDS) for MySQL, PostgreSQL, and Oracle, Google BigQuery, Snowflake, and Microsoft SQL Server.

##### Cloud Object Storage and File Systems

These connectors integrate with hyperscaler storage solutions for both structured and unstructured data.

Examples include Amazon S3, Google Cloud Storage (GCS), and Azure Blob Storage.

##### Streaming and Messaging Services

Connectors that handle continuous, real-time data streams support event-driven scenarios and real-time processing.

Examples include the Amazon Kinesis Connector.

##### Integration Platforms

The MuleSoft Anypoint Connector integrates Data 360 with a wider range of applications and databases via the Anypoint Exchange.

##### Unstructured Data Connectors

These connectors support ingesting and referencing unstructured data (data that lacks a pre-defined model) to power capabilities including analytics, search, AI-driven automation, and generative AI applications. All of these connectors are built on the Data 360 Connector Framework, providing a consistent experience across setup, administration, and data delivery.

Examples include Box, YouTube, GitHub, Jira, Helpjuice, Adobe Experience Manager (AEM), Microsoft SharePoint, Google Drive, and web crawlers.

Paid-media and advertising-performance data (impressions, clicks, spend, conversions) reaches Data 360 through Marketing Intelligence, which is built natively on the Salesforce Platform and uses Data 360.

#### Data Transforms

Data transformation in Data 360 cleans, enriches, and shapes raw ingested data into normalized, actionable data assets aligned with the Customer 360 data model. It supports data harmonization, quality improvement, and readiness for downstream use cases like profile unification, segmentation, and activation. Transformations use both source data lake objects and Data Model Objects as input and write the results to new DLOs or DMOs, respectively.

Data 360 provides two primary transformation paradigms to address different data velocity requirements: batch data transforms and streaming data transforms.

##### Batch Data Transforms

Batch Data Transforms are designed for high-volume processing based on a defined schedule or on-demand trigger. This engine handles complex, resource-intensive restructuring operations.

The Batch Transform process is configured using a visual, low-code pipeline canvas that enables users to define multi-stage transformation logic. This engine supports complex restructuring operations for canonical data model alignment: data structuring and normalization. This includes pivoting (decomposing denormalized records into multiple normalized records) and flattening (restructuring hierarchical data, like JSON, into structured tables). The system's execution mode supports both full synchronization (processing all records) and an incremental processing mode. The incremental mode reduces processing time and resource consumption by only processing records that have changed since the last successful run. Batch transforms suit tasks that do not need real-time updates, such as periodic aggregations and complex data restructuring.

A batch data transform writes its results through an output node to a new or existing DLO, which can then feed identity resolution, calculated insights, or segmentation. Batch data transforms can be packaged in data kits and deployed into a data space you select. To move changes from sandbox to production, use a DevOps data kit and a change set.

##### Streaming Data Transforms

Streaming data transforms process data continuously and incrementally in near real-time as it flows into the system, which makes them suited to low-latency use cases.

The primary interface is an SQL-first approach, where transformations are defined as a SQL SELECT query that continuously executes against the incoming stream of record changes. This engine supports core transformation functions, including data cleansing and standardization (for example, validating personally identifiable information (PII) and standardizing data formats) and data enrichment and merging (using Joins and Unions). Transform results can be written directly to Engagement DMOs in streaming transform mode, so processed engagement signals persist immediately without additional pipeline steps. The engine also supports Real-Time Insights over non-real-time DMOs.

The engine supports Streaming Lookup JOINs to enable real-time data enrichment and lookups against static or slowly changing reference data, producing instant profile updates. Streaming transforms suit use cases like event monitoring, immediate personalization, and real-time profile updates.

### Zero Copy Data Federation and Data Sharing

Data 360 supports Zero Copy federation and data sharing, which eliminates the need to move or duplicate data. This capability lets users directly access data from external sources and share data with external environments, reducing complexity and storage costs while working from the freshest data.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/zero-copy-data-federation-data-flow-diagram.png" alt="Zero-copy federation queries an external lake in place. Data sharing exposes Data 360 storage through Data 360 Query.">

#### Data Federation

Data 360 supports zero-copy federation with external data warehouses (Snowflake, Redshift), lakehouses (Google BigQuery, Databricks, Azure Fabric), SQL databases, and many other sources. Its abstraction layers enable direct querying of external data without duplication, which reduces ingestion time and storage costs and keeps information up to date.

Data 360 simplifies access to external and federated data by providing a unified metadata layer that abstracts both Salesforce and external objects. This layer enables the entire Salesforce platform and its applications to use this data.

Data 360 supports both file and query-based federation, with live query and access acceleration as shown in the figure. Labels (1) and (2) illustrate query federation (including live query pushdowns) and file-based federation for accessing data from external data lakes, warehouses, and other sources. Label (3) highlights acceleration of federated access from those sources.

##### Query Federation

The query federation layer is the core of Data 360 federation. It manages the process of accessing external data and performing intelligent query pushdowns (illustrated by label 1). Data 360 connects to and retrieves data from sources using the Java Database Connectivity (JDBC) protocol, enhanced with additional logic for improved efficiency. The Query Federation Layer understands and translates different SQL dialects, figuring out the optimal part of the query to be pushed down to external systems for efficient processing, retrieving the results, and performing any necessary further processing to derive final insights.

Data 360 provides an optional acceleration feature for its federated capabilities. When acceleration is activated, Data 360 caches the federated data (illustrated by label 3\) to achieve faster access and lower costs, as it avoids repeated, direct access to external sources. This cache is treated as an acceleration layer and is incrementally updated to quickly reflect any changes in the external source data, so the accelerated view stays near real-time.

##### File Federation

Data 360 supports file-based federation (illustrated by label 2\) for accessing data from external data lakes and sources. The technical basis for this zero-copy capability relies on standardization: the underlying data must be in the Apache Parquet file format and use the Apache Iceberg tabular format. Data 360 can federate into a source that exposes an Iceberg REST Catalog (IRC) for metadata and storage access, which gives governed access to files outside the platform. The catalog must implement the Iceberg REST OpenAPI specification. File Federation doesn't connect over AWS PrivateLink or Azure Private Link, so the catalog and storage must be publicly accessible. The exception is an Amazon S3 bucket in the same AWS region as the Data 360 org, which can connect through a VPC gateway endpoint. File Federation storage can be Amazon S3, Azure Data Lake Storage Gen2 (ADLS Gen2), or Azure Blob Storage.

File Federation queries Parquet data organized as Iceberg V1 tables. It doesn't support querying Iceberg tables configured to use V2 Merge-on-Read position or equality deletes, or V3 deletion vectors. Account for this in Zero Copy federation patterns that involve managed Iceberg sources.

With file-based federation, the Data 360 compute framework handles all data processing because it directly accesses the underlying storage. Data 360 therefore avoids the need for query pushdown and for managing various SQL dialects, both of which query-based federation requires.

#### Data Sharing

Data 360 facilitates both query-based and file-based sharing of data it manages with external data lakes and warehouses (labels 4 and 5).

##### Query-Based Sharing

For query-based data sharing, Data 360 exposes a JDBC driver by which external engines and applications can get secure access to the data. This mechanism allows external systems to connect, authenticate, and execute live queries directly against the data within Data 360.

##### File-Based Sharing (Data Share and DaaS)

The primary mechanism for file-based sharing involves two concepts: data share and data share target, which use the DaaS (Data as a Service) API.

* Granular Control: The data share concept allows customers to precisely define what objects (DLOs, DMOs, and CIOs) are shared externally, preventing unintended data exposure.
* Secure Targeting: It also controls the data share target, making sure that data is only available to explicitly authorized external environments, accounts, or partner organizations (for example, sharing with a specific Redshift or Databricks instance).

The DaaS API provides a secure and governed interface for external engines to consume data. It grants access to both the metadata and the underlying table storage while preserving all the Data 360 semantics, so external engines access the data in a consistent, meaningful context.

## Security, Governance, and Residency

This section covers how Data 360 protects data and where it is processed. It starts with private connectivity, then covers governance, encryption with your own key, and data residency.

### Private Connectivity

Many security-sensitive customers (regulated industries, public sector, large enterprises) block all public-internet access to their data lakes, which otherwise prevents Data 360 and Agentforce from reaching those environments. Because Data 360 runs on AWS, reaching a customer data lake on another hyperscaler requires a private, cross-cloud network path.

#### Private Links

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/private-links-architecture.png" alt="Two Snowflake accounts, each reached from Data 360 in us-east-1 over its own endpoint and link, as described below.">

On AWS, Data 360 connects to customer-managed sources (including third-party lakes such as Snowflake) through Private Connect for Data 360, built on AWS PrivateLink, so traffic never traverses the public internet. Each private network route has its own unique VPC endpoint. Data 360 manages the endpoint, and your cloud provider manages the VPC endpoint service.

#### Private Interconnect

For data sources in Azure or Google Cloud, Data 360 still connects over a private route that keeps data off the public internet, under two deployment models:

* **Self-managed**: You build the private path from the source's cloud to your own AWS VPC (a Salesforce reference implementation for Databricks on Azure uses Azure ExpressRoute, an Equinix Fabric Cloud Router, and AWS Direct Connect), and Data 360 connects to VPC endpoint services in that VPC through AWS PrivateLink.
* **Salesforce-managed (Private Connect Multicloud)**: Salesforce provisions and maintains the cross-cloud connection, including private endpoints in the source's cloud. Private Connect Multicloud is available for Snowflake and Databricks on Azure and for BigQuery on Google Cloud, in Data 360 regions where Salesforce has cross-cloud transit infrastructure. Supported connection types vary by source, so check the source's Private Connect documentation before you choose this model.

For the full private-connectivity framework (AWS PrivateLink specifics and connector-by-connector support), see the dedicated [Data 360 Security Architecture guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html#securing-cross-cloud-data-access-the-private-connectivity-framework).

### Data Governance in Data 360

Salesforce Data 360 provides a governance framework spanning data quality, security, and adherence to regulatory mandates across the entire data lifecycle.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/data-governance-architecture.png" alt="Data 360 tags and classifies data and enforces attribute-based policies on it for query, AI retrieval, and CRM enrichment.">

Data 360 offers two policy categories. Role-based access control (RBAC) uses permission sets to grant access to specific objects in a data space. Attribute-based access control (ABAC) evaluates attributes at runtime, including user custom permissions and data tags, data sensitivity levels, and data classifications. Every org starts with an Allow All policy that grants users access to all objects in their assigned data spaces. To enforce granular access, admins create access policies and delete the Allow All policy.

Policies control access at the object, field, and row level, and dynamic data masking policies mask fields based on their tags. Access policies are enforced at query time. Tags and classifications (for example, PII.Email and protected health information (PHI)) propagate automatically from a source object to the DMOs generated by process definitions (such as data streams, identity resolution, calculated insights, and segments). Tags added to a source after its downstream objects exist must be propagated manually. Data 360 can suggest tags, which an admin reviews and approves.

Policies don't apply uniformly: Copy Field Enrichment runs in system mode and copies all records to the target CRM objects, so apply CRM security to them. Data 360 governance is administered in Salesforce using permission sets, custom permissions, and role- or attribute-based policies.

For the full governance architecture, including tagging and classification, see the dedicated [Data 360 Security Architecture guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html#data-governance-in-data-360-the-foundation-of-trust-control-and-intelligence).

### Data 360 Encryption: Bring Your Own Key (BYOK)

Data 360 encrypts all data at rest with Salesforce-managed keys by default. For regulated enterprises, Platform Encryption for Data 360 lets the customer control the org-specific root key that secures the data encryption keys (DEKs), through one of three options. With customer-managed keys (CMK), the customer generates and controls the root key in Salesforce. With External Key Management (EKM), the customer manages keys externally in their own AWS Key Management Service (KMS) account. With Bring Your Own Key (BYOK), the customer uploads their own root key material directly into Salesforce, without needing an AWS KMS account. Root keys don't control the DEKs used to encrypt unstructured data flows in Data 360.

For setup, key rotation and lifecycle, and the EKM-versus-BYOK trade-offs, see the dedicated [Data 360 Security Architecture guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html#foundation-of-protection-encryption-at-rest-and-in-transit).

### Data Residency and Regional Processing

Data 360 residency follows Hyperforce. Each org is provisioned into a Hyperforce region, which can differ from the region of your other Salesforce clouds, and Data 360 provides in-country data residency in every country where [Hyperforce is available](https://help.salesforce.com/s/articleView?id=000314281&type=1). Residency is set at provisioning and is per-org: a single org's data resides in one region. Stored customer data remains at rest in that country, with limited exceptions for operating the service (for example, support and operational access, Salesforce controller data that is not customer data, integrations to services not yet available on Hyperforce, product components that run in other countries, and any movement the customer initiates).

#### Regional Processing of AI and LLM Inference

Data-at-rest residency does not guarantee that AI processing stays in region. Geo-aware routing sends generative AI requests to model servers closest to the org's Einstein generative AI platform region. This region is the Data 360 region if the platform was enabled on or after June 13, 2024. If a request fails in the designated region, Salesforce reroutes it by default instead of returning an error. Salesforce-managed models eventually reroute requests to a US region. As a result, prompts from an org whose stored data is pinned outside the United States can be processed by a model hosted elsewhere.

If you design for strict residency, treat per-region model availability as a first-class constraint. For some models, you can change this behavior by turning on Enable In-Region Model Requests Only in Einstein Setup. For Anthropic and GPT models, the setting disables region fallback entirely, so requests that can't be processed in the designated region fail instead of re-routing.

Regional processing is distinct from the data-handling guarantees of the Einstein Trust Layer. The Trust Layer's zero data retention policy governs what external LLM providers may store or use for training, not where the inference physically runs. Both matter for a residency assessment, but they answer different questions.

## Unstructured Data

This section covers how Data 360 stores and processes unstructured content, such as documents and files. It starts with storage and processing, then covers Enterprise Knowledge, which uses those capabilities.

### Unstructured Data Storage and Processing

Data 360 supports storage and management of structured (tables), semi-structured (JSON), and unstructured data across data ingestion, processing, indexing, and query mechanisms. Data 360 supports unstructured data types beyond text, including audio, video, and images.

Grounding has two sides: ingestion and retrieval.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-grounding-pipeline.png" alt="Ingestion feeds keyword and vector indexes, and retrieval queries those indexes for RAG and search.">

Data 360 manages unstructured data by storing it in columns as text or in files for larger datasets. It supports data federation for unstructured content, which allows for the integration and management of data from multiple sources.

Data 360 then prepares and chunks the data, generates embeddings, and builds both keyword and vector indexes. Data 360 hosts multiple out-of-the-box and pluggable models for chunking and embedding generation. Data 360 supports automated and configurable transcription of audio and video content for subsequent processing and indexing.

The search service provides keyword indexing. For vector indexing, Data 360 supports both native indexing (with Hyper) and dedicated vector databases. Data 360 also integrates with Salesforce Search platform to support keyword indexing on unstructured data. Such integrated multi-modal indexing in Data 360 powers search on any unstructured data.

For retrieval, Data 360 provides APIs for search. The Hyper-based unified query facilitates ensemble queries across structured data, keyword indexes, and vector indexes, maintaining strict visibility and permissions, which improves RAG and search.

#### Search Index Pipeline

The Data 360 search index pipeline is a modular, extensible architecture.

##### Pipeline Stages

Each document passes through these stages in order:

1. Parsing
2. Pre-Processing
3. Chunking
4. Post-Processing
5. Embedding

All stages also support LLM-based processing, so customers can write custom prompts. Both the pre-processing and post-processing phases can include multiple sequential steps, so complex transformations can be composed flexibly. Each stage is metadata-driven, so every stage can be configured and extended from one place without code changes.

Examples of pre-processing include operations such as noise elimination, language normalization, and image understanding (optical character recognition and captioning), while post-processing stages may include metadata enrichment, semantic grouping, or advanced techniques such as Raptor chunking.

Parsing includes a Docling parser for complex tables and layouts and an LLM-based parser for holistic document processing. Visual data in RAG uses LLM and Docling image processing so agents can extract insights from diagrams, flowcharts, and infographics embedded in documents, not just text. Prepend field chunking adds metadata such as file path, title, URL, or labels to the front of each chunk, which improves agent retrieval accuracy.

##### Code Extension

The pipeline supports Data 360 Code Extension, which lets you plug in custom logic at any stage. The code extension components are lightweight Python functions whose lifecycle (execution, scaling, and failure handling) is fully managed by Data 360. Domain-specific processing can be introduced quickly while consistency and governance are maintained across the platform.

#### Intelligent Context

Intelligent Context is a UI for setting up the index configuration that the search index pipeline builds. Admins and data stewards use it to shape that configuration with prompts and test it on a small sample before indexing the full set. Retrievers and agents then query the resulting index. It requires Agentforce generative AI features and Einstein Generative AI turned on in Data 360.

#### Document AI

Data 360 Document AI extracts structured, queryable data from unstructured and semi-structured documents such as invoices, resumes, lab reports, and purchase orders. You define a document schema (the fields and tables to extract) and choose between batch mode, which processes documents referenced by unstructured data model objects (UDMOs), and real-time (transactional) mode, which calls the Document AI APIs directly without UDMOs. Extracted data lands in Data Lake Objects that you then model and route onward. For schema design, the batch-versus-transactional decision, governance, and a quick-start sequence, see the dedicated [Data 360 Document AI](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-document-ai.html) guide.

### Enterprise Knowledge

[Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&type=5), a Service Cloud product, represents content that has been curated, manually or automatically, from the broader pool of enterprise data, and is distinct from raw data.

Enterprise Knowledge applies Data 360 capabilities in four stages:

* **Ingestion and Storage**: CRM Connector ingests Salesforce knowledge articles, and Data 360 Connector Framework unstructured connectors ingest raw content and metadata from external sources. The content is ingested into source-specific unstructured data lake objects mapping to the content on SFDrive (or source in case of zero copy). Data 360 supports a variety of unstructured connectors, including web-based sources (Web Crawler, Sitemap), collaboration and file platforms (Microsoft SharePoint, Google Drive, Box), developer and support tools (GitHub, Jira, Confluence, Zendesk), knowledge management systems (Guru, Helpjuice), content platforms (Adobe Experience Manager, YouTube), and cloud storage providers (Amazon S3, Azure Storage, Google Cloud Storage).
* **Harmonization and Structuring**: The Harmonization Pipeline processes UDLO and file data, performing cleaning, normalization, enrichment such as natural language processing (NLP), PII masking, and transformation into the harmonized intermediate format, stored in SFDrive and a harmonized UDLO that maps to it.
* **Indexing**: The search index pipeline is triggered over the harmonized content and Search Indexes are configured for each harmonized unstructured data model object.
* **Consumption**: Consuming applications include search, retrieval, rendering, and linking to business objects like Case. When users view or click content in a consuming application, Enterprise Knowledge captures those interactions as engagement data which feeds usage analytics.

## Insights, Identity, and Activation

This section covers how Data 360 turns data into insights, identities, and actions. It starts with incremental change processing, then covers calculated insights, identity resolution, data graphs, segmentation, activation, data actions, and the real-time layer.

### Incremental Change Processing

After the data object lifecycle, Data 360 refines and enriches the data further to prepare it for activation and analysis. Streaming transforms, Streaming Insights, identity resolution, and segmentation all rely on one mechanism for handling data changes: incremental change processing. It works in near real time and across massive datasets, so agents act on governed, incrementally fresh data.

#### Powering Incremental Processing

To achieve efficient, near real-time processing on terabyte-scale tables with millions of potential updates, Data 360 needs to know precisely when data changes and then process only what changed. It does this with two complementary mechanisms: native change notifications that signal when something has changed, and snapshot-based change extraction that identifies exactly what changed. Incremental processing also underpins agentic AI correctness. Identity resolution run on stale data, or segments evaluated against out-of-date profiles, produce incorrect agent actions. Reacting to changes as they commit, rather than polling potentially stale tables, keeps agents working from the latest state of enterprise data.

Instead of polling the data lake, the platform reacts to atomic commit events through a standardized event format and a high-throughput delivery system. Every successful write (INSERT, UPDATE, DELETE) to an Iceberg table ends in an atomic swap of the table's current metadata pointer in the catalog. Data 360 configures the underlying object storage layer to emit a native notification whenever a new metadata snapshot is written to the table's directory.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-change-events.png" alt="Lakehouse commit emits a change event; a client library fans it out to three consumers that process only changed records.">

A standardized client library consumes these notifications and can enrich them with snapshot metadata on request.

Downstream pipelines (Streaming Insights, identity resolution, and segmentation) can subscribe to these events and act only when data has changed, which avoids costly full-table scans. This native-notification path applies to data ingested into the Data 360 managed lakehouse. For federated Iceberg tables, Data 360 builds its own change data feed instead, and it needs a primary key to do so. Features that detect changes, such as data actions, require you to define the key with Iceberg's identifier-field-ids and to configure your writers to respect it.

To process those changes efficiently, Data 360 uses Iceberg snapshots to generate the changed records and materializes them as part of each write. Each consumer then reads the changed records directly instead of running its own expensive snapshot diff, so streaming transforms and Streaming Insights process only the altered rows. For large datasets this lowers cost and latency, and enables incremental identity resolution. Real-Time Insights can also reference non-real-time DMO fields, so not every upstream object has to be real-time.

### Calculated Insights

Calculated insights (CIs) in Data 360 allow customers to define and generate aggregated metrics from their data. These metrics are then used for timely customer engagement, analysis, segmentation, and activation. CIs are defined either through no-code/low-code drag-and-drop or direct SQL authoring. The aggregated data computed by CIs is written to Lakehouse and represented as a calculated insight object (CIO).

There are two main types of calculated insights:

* **Batch Calculated Insights**: Designed for complex, high-volume data aggregation, where metrics can be computed manually or on a schedule (every 1, 6, 12, or 24 hours).
* **Streaming Insights**: Generate metrics and actions from real-time event data, enabling immediate, low-latency customer engagement. Streaming CIs use Spark Structured Streaming and support windowed aggregations on high-velocity event data.

Calculated insights are defined on data model objects or on other calculated insight objects, and can surface real-time insights even from non-real-time DMOs. The calculated insights service manages the orchestration of both batch and streaming jobs.

Both batch and streaming computations run on Spark: batch as periodic scheduled jobs, streaming via Spark Structured Streaming. For cost efficiency, the calculated insights service groups CIs that share dependencies or source data objects into the same job.

Streaming Insights computation relies on incremental change processing: native change notifications signal when new data has arrived (avoiding costly full-table scans), and snapshot-based change extraction supplies the precise set of changed records for the engine to process incrementally.

### Identity Resolution

Identity resolution transforms disparate data from multiple sources into a single unified profile.

A unified profile isn't a "golden record", and identity resolution doesn't pick winning values or override any existing data while unifying profiles. Unified profiles serve as a set of keys (often referred to as a "key ring") that unlock your source data by identifying all matching records that relate to the same entity, within one data source or across many sources. With this information, you can select the right source system data to use for a given business use case. Data 360 Identity Resolution supports real-time engagement and activation. It is not a replacement for a Master Data Management (MDM) system like Informatica. MDM provides strict governance, stewardship workflows, and an immutable Golden Record for enterprise-wide systems of record. Data 360 Identity Resolution (IR) is optimized for "best view for action right now" instead of a legally binding truth.

Identity resolution can consolidate a variety of record types, including Individuals, Accounts, and Households. It can also be used to match leads to existing accounts. Unification supports a complete Customer 360 view across both B2C and B2B scenarios.

The identity resolution pipeline is cloud-native and processes large data volumes. The process involves four key stages, relying on a search index to find match candidates:

* **Candidate Selection**: Candidate selection searches for records that may belong to the same entity. Records are analyzed against a customizable set of rules, each of which contains a set of criteria that define what data to match at which level of strictness. To efficiently retrieve potential matches from the data store, the system generates indexes to find likely matching records using two techniques:
  * **Blocking Keys**: A blocking key is a value generated from a record's data and match rules (like the first few letters of a name or a normalized phone number) to group potentially similar records together. Each record has multiple blocking keys that are indexed and stored as an inverted index, so the system only performs detailed comparisons on small groups of records, rather than across the entire dataset.
  * **Locality Sensitive Hashing (LSH)**: For match rules with fuzzy matching, hashes are generated based on embeddings from trained models.
* **Deep Matching**: After the candidate selection step creates smaller groups of potential matches, the system begins a more detailed comparison. In this stage, AI models and advanced algorithms analyze each pair of records to calculate a probabilistic match score. This score quantifies the likelihood that two records refer to the same entity by intelligently comparing fields that often contain misspellings, variations, or formatting differences. Match methods include Exact (case-insensitive, available for all objects and fields), Exact Normalized (standardizes formatting for specific fields such as email, phone, and address, for example by removing spaces and special characters from phone numbers), and Fuzzy at high, medium, or low precision (an AI model that matches misspellings, nicknames, and other variations).
* **Clustering and Unification**: Once matching records are identified from the candidates, they are grouped into a cluster. This process includes resolving transitive matches. For example, if Record A matches Record B, and Record B matches Record C, all three are linked into the same cluster even if A and C don't match directly. These complete clusters form the foundational structure of the unified profile. All related source records are linked under a single, persistent identifier. A unified profile can include at most 50,000 source profiles. Large unified profiles usually result from poor data quality or match rules that are too broad.
* **Reconciliation**: Data values from all clustered source records are evaluated using defined Reconciliation Rules (for example, *Most Frequent*, *Most Recent*, or *Source Priority*) to populate the resulting unified profile with an excerpt of profile data. Reconciliation doesn't overwrite any existing data, as all source data is available using the keys linked to the unified profile.

#### Identity Resolution Types

The architecture supports the resolution of multiple entity types to fulfill a variety of use cases.

* **Individual Matching**: Focuses on creating the Unified Individual profiles, which link all known personal identifiers (emails, phone numbers, loyalty IDs, cookies) to a single person.
* **Account Matching**: Focuses on creating the Unified Account profiles, which link data about accounts. When matching on company names, the engine uses a finely tuned model when fuzzy matching.
* **Household Matching**: Extends the matching logic to aggregate Unified Individual records into groups of related individuals.
* **Cross-object matching**: Identity resolution can also match leads to existing accounts, so you can identify customers you already have a relationship with. To do this, you create a separate ruleset with Lead as its primary data model object.

#### Near Real-Time Processing

To keep the unified profile current, identity resolution runs incrementally under normal operations and processes only new or modified records, which keeps costs proportional to data change volume instead of total data size.

Identity resolution processes only records that are new or changed since its last run, so unchanged records don't consume credits, even when a data source runs a full refresh.

Processing speed varies with how source data is received. Small batches of changes can be processed by identity resolution as frequently as every 60 minutes to 24 hours for standard IR (depending on the data source). Real-time IR is available for use cases that require profile updates within milliseconds, such as in-session personalization and live segmentation evaluation. The two modes differ as follows:

* **Scheduled IR (standard):** Processes new and changed records incrementally on a scheduled cadence (as frequently as every 60 minutes to 24 hours, depending on the data source). Segments and Calculated Insights run against the Data 360 Lakehouse and are updated on their own scheduled cadences. They are not automatically updated in sub-second time.
* **Real-Time IR:** Matches an active user to a unified profile in milliseconds and triggers real-time insights and real-time segments based on that profile. **Real-time data graphs and the related real-time processes (real-time identity resolution, real-time insights, and real-time segments) require the Sub-Second Real-Time Profile & Entities add-on.**

#### Source Profile Linking

The system maintains identity link objects, specifically the IndividualIdentityLink DMO and PartyIdentificationIdentityLink DMO, that map every source record ID to its corresponding unified profile ID. This foundational data structure allows the engine to efficiently track relationships and quickly propagate changes and updates to the unified profile, so customer experiences (such as website personalization, next-best-action recommendations, and segmentation) always use the freshest available customer data. A source profile is defined as a group of records from the Individual DMOs and related objects, such as the Contact Points DMOs and Party Identifiers.

### Customer Data Platform and Data Graphs

Data 360 provides native Customer Data Platform (CDP) capabilities across both business-to-business (B2B) and business-to-consumer (B2C) models, building on identity resolution. It is natively integrated into the Salesforce metadata framework, so you can act on that data in applications such as Sales, Service, and Marketing Cloud.

A key concept that supports the unified profile is the data graph. Data 360 offers an enterprise data graph in JSON format, which is a denormalized object derived from various Lakehouse tables and their interrelationships. Data graphs can be refreshed on a schedule or by streaming, which updates the graph within minutes when source data changes. For sub-second latency, use a real-time data graph.

A Profile data graph can include calculated insights, as long as each one is based on a data model object that's also in the graph. Data Graphs support ABAC governance controls. Access policies can restrict or filter what data is returned in queries, but row-level security policies on the DMOs in a data graph aren't applied to the graph. Data graphs enforce access through tags propagated from those DMOs, and a tag added to a DMO after the graph is created must be propagated manually. If a field in a data graph is governed by a masking policy, users can't access the graph.

These data graphs are tailored to specific applications and give generative AI prompts relevant customer or user context. The real-time layer of Data 360 uses a Profile graph for real-time personalization and segmentation.

The data graph you build determines how fresh the data is and how quickly it's available during a session. That makes the graph type an architecture decision. A use case that personalizes as a visitor arrives, such as a website or app experience, needs a real-time graph with record caching on, so returning visitors see personalization from the first page. A use case that runs on a schedule, such as segmentation or reporting, fits a standard graph, which refreshes on a set cadence. Before you choose, decide how fresh the data must be, how long cached records and sessions should persist, and how often a standard graph should refresh.

### Segmentation

Segmentation is the core process of transforming unified individual profiles into actionable audiences. The Data 360 Segmentation platform supports complex rules, aggregation-based filters, and window-based ranking at petabyte scale, over a data model of thousands of objects and relationships.

#### Segmentation Types and Cadences

Data 360 supports various segment types to meet distinct business requirements for speed, complexity, and hierarchy:

* **Standard Segment**: The primary, batch-processed segment type. It publishes on a customizable schedule: Standard Publish every 12 or 24 hours, or the faster Rapid Publish every 1 or 4 hours. A rapid segment can process up to 600 million records (the total across the data streams associated with the segment) and can run up to 24 scheduled publishes per day. You can configure the lookback window for rapid publishing up to your org's maximum period.
* **Real-Time Segment**: This segment completes on-demand in milliseconds for immediate action based on recent events and profile data. It is optimized for instant personalization but cannot use exclusion criteria or nested batch segments.
* **Waterfall Segment**: A hierarchical structure of subsegments used to prioritize a customer into a single, most valuable segment if they qualify for multiple criteria.
* **Nested Segment**: This allows for reusing an existing segment as a filter for a new, more specific segment (a refinement of a base segment), inheriting the schedule of the parent segment.
* **Einstein Segment (AI-Generated):** Data 360 also supports Einstein Segments, where AI automatically generates segment criteria based on natural language prompts.

Data 360 surfaces two types of population counts during segment authoring:

* **Filter-Level Counts**, for direct attributes (1-to-1 traits where one match \= one unique person). Use the "Calculate Population" option to identify restrictive filters causing audience drop-off.
* **Container-Level Counts**, for related attributes (groups multiple related events, for example, 50 orders, into unique individual occurrences). This count ensures that you're counting unique people rather than total transactions.

#### Segmentation Engine: Architecture Fundamentals

Data 360 Query handles segmentation count computations, but the Spark compute layer calculates the actual segment membership by running Spark SQL queries over customer data. That data can reside in the Data 360 Lakehouse, in external systems reached through Zero Copy data federation, or in both. Segmenting on federated data has limits: rapid segmentation and activation aren't supported, and only a limited set of predicates is available for segment and calculated insight criteria.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-segmentation-service.png" alt="Segmentation Service with job telemetry above Query, Compute, and the Lakehouse.">

The engine adjusts compute to workload size and complexity, and it uses adaptive durations and retry logic to stay within service level objectives (SLOs). Accelerated segment counts use sampling to give rapid size estimates during segment creation instead of running the full query.

### Activation

Activation is the final step in the Data 360 lifecycle. Its core function is to transform static, segmented, unified individual profiles into actionable and enriched data and deliver this data to internal and external endpoints (such as Marketing Cloud, Commerce Cloud, and Adtech platforms like Facebook, LinkedIn, and Google). This process is designed to trigger personalized customer journeys and near real-time interactions. It supports advanced capabilities like related attributes, activation membership filtering, consent filtering, limiting, and ranking.

Data 360 offers two activation methods, batch and streaming, plus Flow-based options for external delivery and channel compliance:

* **Batch Activation**: Designed for high-volume, scheduled operations such as large-scale email campaigns and advertising audience refreshes. Data is delivered by staging it to Secure Internal Buckets (Cloud Object Storage) or via Secure File Transfer, followed by an API ingest process initiated by the target system. Batch activations can use a special refresh mode (incremental) to reduce volumes sent to and processed by Salesforce partners. Batch DMO Activations can also be published on-demand via the Connect API, which eliminates reliance on manual activation scheduling.
* **Streaming Activation**: Optimized for near real-time use cases requiring event-driven automation. Delivery is achieved through direct API calls sent to the destination endpoint.
* **Activation-Triggered Flows (ATF)**: This highly platformized channel provides a no-code/low-code approach for integrating audience data with hundreds of API-enabled engagement platforms. Upon activation completion, Data 360 populates an Audience DMO, which then triggers a High Scale Flow. The Flow engine subsequently consumes the audience data and uses platform capabilities like External Services and Mule Outbound destinations to make calls to the final API-based destination. This method reduces the time to onboard new activation targets. ATF supports Batch DMO Activations, not just segment-based activations, allowing a DMO in the Profile, Engagement, or Other category to trigger a flow upon activation.
* **Flow-Orchestrated Activations (FOA)**: FOA allows customers to call Data 360 Activations directly from the Flow canvas, using Flow's native logic (Decisions, Loops, Waits) to orchestrate fully automated, multi-channel journeys. A single flow can send to several channels, such as Marketing Cloud journeys, email, SMS, or external systems through HTTP callouts and MuleSoft connectors, and exit rules can end the flow when a customer's circumstances change.

Activation uses the same patterns as segmentation for job management, distributed execution, and monitoring. This includes the principles of the job orchestration service for lifecycle management and the compute layer (Spark) for processing, and relies on job telemetry for performance observability and service level objective adherence.

Activation also includes several supporting capabilities:

**Activation Target Management:** oversees the secure connections, credentials, and configurations for all destination endpoints. It guarantees that data formats and security protocols are standardized, ensuring dependable outbound delivery to various platforms, including Marketing Cloud, Adtech partners, and other external applications. Credentials are secured through Named Credentials and External Credentials.

Activation tailors the payload for specific targets. For Salesforce Marketing Cloud, this includes Business Unit (BU) Aware Filtering, Multi-EID support, and cross-pollination controls.

**Communication Governance:** acts as a gatekeeper, ensuring data usage and communication are compliant with customer preferences and legal requirements. A centralized consent model unifies all customer preferences (from global opt-outs to channel- and purpose-specific consent) and stores them on the Unified Individual profile. At activation, you enforce these preferences with filters you configure: filter the segment on the Unified Individual field that stores Do Not Share or Do Not Sell requests, apply consent filters to contact points, and set a California Privacy Rights Act (CPRA) privacy type on each external activation platform to turn on filtering by data privacy requirements. Data 360 is also a Health Insurance Portability and Accountability Act (HIPAA) Covered Service under the Salesforce Business Associate Addendum (BAA). With a signed BAA that includes Data 360, you can use PHI in it, subject to the BAA's restrictions, such as encrypting PHI that you transmit through the service. The BAA covers only the services it lists, so before you activate PHI, confirm that each activation target is covered.

The system also applies contact point selection rules so it uses the single, most compliant, and preferred contact point for the intended channel before any data is transmitted. Row-level security policies aren't enforced when a segment is created, so a segment considers all records in the object.

**Auditability:** each activation's record home shows its configuration (data space, target, segment or DMO, and refresh type), linked activation-triggered flows, and a publish history of when it ran, how many profiles it sent, and its status. For Marketing Cloud Engagement targets, the history also shows how many profiles were accepted or rejected, and why. Streaming DMO activations also log every payload they send, with commit and processing timestamps, to an append-only audit DMO. Together, these support accountability for compliance reviews, troubleshooting, and regulatory inquiries.

### Data Actions

Data 360 can trigger pipelines in response to data events. An event, such as a drop in a customer's account balance or a Calculated Insight detecting "High Churn Risk," can trigger a Salesforce Flow to orchestrate a corresponding action. Similarly, updates to key metrics, such as lifetime spend, can be automatically propagated to relevant applications.

Data Actions continuously monitor for data changes using native change notifications and snapshot-based change extraction. Data 360 evaluates these changes against tenant-configured action rules, such as threshold monitoring or state changes. When these rules are met, a data action event, specifically a DataObjectDataChgEvent, is generated. This event is enriched with additional information (for example, customer loyalty status) and immediately sent to its configured destination, such as Salesforce Flow or an external application, to trigger business orchestrations.

You can monitor each data action in the Event Activity dashboard, which tracks events identified, processed, published, and failed.

### Real-Time Layer

The Data 360 real-time layer is backed by the Data 360 CDP and extends its concepts for real-time use cases, processing events such as web and mobile clickstreams, visits, cart data, and checkouts at millisecond latencies. It continuously monitors customer engagement and, when a real-time match finds an existing customer, calculates real-time insights and builds real-time segments based on the unified profile, saving the results to the real-time data graph record for immediate personalization.

For example, when a consumer purchases an item on a shopping website, the real-time layer quickly detects and ingests this event, identifies the consumer, and enriches their profile with updated lifetime spend information, which lets the site personalize their experience with sub-second latency. The layer also supports real-time triggering and responses, which enables immediate actions based on customer interactions.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/real-time-layer-architecture.png" alt="Personalization Engine over a sub-second data layer, over eight capabilities from Data Connect and Identity to Governance.">

The Data 360 real-time platform combines a streaming pipeline, low-latency storage, and a sub-second processing layer.

Web and Mobile SDKs (including the Salesforce Interactions SDK, which you embed in your website) and the Ingestion API (a REST API) collect behavioral and interaction data from web and mobile applications and transmit it to Data 360. Standard event types such as cart, order, and catalog events are supported out of the box, and you can define custom events for other behavioral data. From there, the data is routed along two parallel paths: to the Real-Time Layer for millisecond-latency processing, and to the Lakehouse Layer for integration with batch and streaming data pipelines.

The Real-Time Layer processes incoming data in the context of a user profile, whether anonymous or authenticated, and updates attributes such as total spend or lifetime value to power in-session, real-time personalization. To meet strict latency requirements, the Real-Time Layer is backed by main memory and NVMe (SSD) storage, optimized for high-speed reads and writes of real-time data and customer profiles.

Once data lands in the Real-Time Layer, it passes through a series of processing steps before being committed to the Real-Time Data Graph:

* **Simple Ingest and Transformations**: The data is ingested and transformed for further processing.
* **Identity Resolution**: Exact match rules are applied to unify profiles with all existing match rules sets, so data-aware specialists don't have to create new identity resolution rules sets specifically for real-time.
* **Computed Insights**: Simple computations such as sum and count run in milliseconds on every engagement and update the Real-Time Data Graph. Streaming Insights use Spark Structured Streaming with windowed aggregations.
* **Real-Time Segments**: Data from each engagement is evaluated to determine whether it meets the criteria for defined real-time segments, and users are added to qualifying segments in milliseconds.
* **Real-Time Actions and Triggers**: Each engagement is evaluated against defined rules. When rules are met, a DataObjectDataChgEvent is generated and sent in near real time to a configured data action target: Salesforce Platform Event, Webhook, Marketing Cloud Engagement, or Amazon Kinesis.
* **Real-Time Data Graph and API**: Real-time data graph, which also includes a real-time API, allows brands to retrieve updated JSON-format data for each user, so all customer interactions are informed by the freshest data. Keep each real-time data graph under 200 KB; larger graphs can slow refresh times and query responses.

#### Personalization

Personalization is about knowing who to target, when and where to deliver relevant content and recommendations, what to say, and how often. Salesforce Personalization orchestrates those decisions to optimize goal achievement through personalized experiences. It combines profile understanding via Profile Data Graphs with business context via Item Data Graphs (catalog, offers, promotions) to deliver personalized recommendations and content across channels.

Salesforce Personalization uses the data you include in its profile data graph, such as related objects, segments, and calculated insights, along with in-session behavior, to better target customers throughout their lifecycle.

Personalization Services integrates with Data 360 in two ways:

* Interprets profile, activity, and asset data from Data 360 through a consistent set of models
* Stores personalization decisions, attribution, and experiment results in Data 360 data model objects (DMOs)

## Retrieval and Agent Context

Data 360 gives agents and applications governed access to the data they need through Unified Query, retrieval, and Agent Memory.

### Unified Query

Data 360 Unified Query provides a single query interface for diverse data stores.

The Unified Query layer supports diverse consumption patterns:

* **Hybrid Structured and Unstructured Querying**: The Unified Query layer provides extensive SQL support to query both structured data and the structured metadata of unstructured data. Table functions extend the available operators, enabling specialized search across text, image, and spatial types. Hyper is extended to perform queries combining structured (relational), keyword (full-text) search, and semantic (vector) search, which enables hybrid search across all data types.
* **Accelerated Performance with Hyper**: Data 360 uses Hyper, a high-performance, in-memory engine, to accelerate complex analytical queries and interactive dashboards.
* **Unified Approach for AI and Personalization**: Unified access supports RAG, grounding LLM responses in enterprise data.
* **Integration with Downstream Consumption**: The query layer is the foundational data access layer for UI-driven experiences, APIs, Generative AI workflows, and CRM enrichment, connecting data to activation. As part of AIforce, the Connect REST API provides headless, API-first access to Data 360, so any agent, model, or tool can interact with Data 360 without a browser or UI. Data 360 is also available as a Salesforce hosted MCP server, which exposes the Data 360 Connect API so any MCP-compatible AI client (such as Claude, ChatGPT, or a custom agent) can work with Data 360 directly. An administrator enables the server. See the [hosted MCP servers reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.html) for the servers Salesforce now lists.

Each pattern uses the same query layer, so every consumer accesses data consistently.

### Search and Agent Retrieval on Data 360

This section describes how Data 360 retrieves documents and records for search and agentic experiences: how queries are interpreted, how results are ranked across sources, and how retrieval is tuned.

Enterprise retrieval must meet two constraints. First, enterprise data is kept in siloed services and stores, and access requires the right permissions. Retrieval has to respect who is allowed to see what, or the results can't be trusted. Second, relevance has to be judged across the complete corpus, not within each silo. Better ranking across the whole corpus gives agentic experiences better context.

#### Unified Retrieval Layer

Retrieval starts with a single access point. Data 360 connectors bring in data from many sources, and the Unified Retrieval layer sits in front of all of it. Data that stays in external systems is reached through federated search. Data that Data 360 holds, whether ingested or accessed by zero copy, is searched through advanced indexes. Callers don’t need to know which path a result came from.

The search backends evaluate and enforce security permissions at the earliest stage of data access, which keeps retrieval fast and limits users and agents to what they're authorized to see. You control what retrieval returns by creating governance policies with Data 360 ABAC.

#### Intelligent Query Understanding

Before retrieval, Data 360 interprets what the user or agent is asking for. It converts the query to an embedding for semantic vector matching, and it can rewrite and expand keyword searches to improve accuracy.

#### Finding and Ranking Results

Finding and ranking results takes three steps. First, Data 360 runs retrieval strategies in parallel: hybrid search combines precise keyword matching with semantic vector search over optimized chunks, while full-record search retrieves entire documents at the same time. Second, it combines the results to balance semantic relevance and complete content coverage. Third, a multi-stage hierarchical ranking architecture scores, merges, and re-ranks results from every source and method into a single list. This process surfaces the most pertinent information for the user or agent.

The hybrid score is a relative relevance signal. Compare scores only within a single result set, not across separate query executions.

#### Agentic Search Applications

Search on Data 360 has two kinds of consumers. Agents send longer, more complex queries and need rich, contextual results they can reason over. People send shorter, often ambiguous queries and need snippets and highlighting to assess results quickly in a UI. Which consumer you're serving determines how your application should deliver results.

An application can deliver results in two ways, and agentic search experiences combine both.

For direct search results, an application shows a traditional ranked list, retrieved through a metadata-driven API built on the Data 360 unified search foundation. This suits experiences where a person scans the list and chooses a result.

For agentic answers, an application uses the native Agentforce integration to deliver multi-turn conversational answers. This suits experiences where a user asks a question and expects an answer rather than a list. A primary agent orchestrates actions and queries and delegates all information retrieval to a specialized internal Search Agent. The Search Agent uses a reasoning loop to run parallel searches that explore different facets of the user's request. Its tools include Data 360 unified search across all data types and structured query languages for retrieving precise data from tables and entities.

#### Advanced Retrieval Capabilities

The precision of agentic search depends on retrieval quality. Two capabilities help you tune retrieval: pre-filters narrow what a retriever can return, and the Retriever Playground lets you test a retriever before agents rely on it.

Use pre-filters when agents should retrieve only from a defined subset of your content. Static pre-filters are fixed when you set up the retriever. Dynamic pre-filters take their values at query time, and you can pass them programmatically. A retriever supports up to 10 dynamic pre-filters. Filters combine with AND or OR logic and support the LIKE operator. Filter conditions narrow the records a retriever returns, which improves retrieval accuracy. You can test filters in the Retriever Playground.

Use the Retriever Playground to test a retriever before agents rely on it. You can validate retriever behavior end to end against fully built search indexes, without invoking an LLM. Retrieved chunks and their scores are visible, and you can adjust settings, validate results against ground truth, and save the improved configuration.

### Agent Memory

Agent Memory (formerly Agent Context Engine) builds on Data 360 to give agents trusted, governed context. It is a shared context layer for agents on any supported platform, whether the agent's harness is Agentforce, Google Agent Development Kit, AWS Bedrock, LangGraph, or the OpenAI SDK. The harness keeps the agent loop, including reasoning, tool dispatch, and process execution. Agent Memory supplies the reusable concerns underneath: business semantics, context assembly, memory, and trace capture. It exposes its capabilities through APIs, with SDK adapters as a convenience, so adopting it doesn't require adopting a specific harness package.

#### Persistent Memory

Agents don't retain memory across sessions unless something stores it for them. Agent Memory provides that: persistent recall of past interactions and of what is known about each individual the agents serve. Data 360 processes agent conversations at a periodic cadence during a session and extracts two kinds of memory. Episodic memory is a summary of what happened in a specific conversation. Semantic memory is what is true about the customer: profile facts (durable identity facts) and profile preferences. Extracted memories are stored in the AiParticipantInsight object and linked to the unified individual (a single resolved identity that persists across agents, sessions, and channels). Data 360 makes them available for context retrieval within seconds of extraction.

Applications can also curate memory directly. The Memory APIs create, read, update, and delete profile facts and preferences alongside the memories that automatic extraction produces. When an API write and the extraction pipeline write to the same scope, the API write takes priority.

#### Context Assembly and Data Access

You register an agent once, in the Data 360 UI or through the Agent Memory APIs. Registration sets the agent's data space, which determines the data the agent can access and the unified individual it uses, and provisions the infrastructure to store conversations, extract memories, and retrieve context. The agent then sends conversation entries (messages and traces) to Data 360 through the conversation APIs.

When the agent calls the GetContext API, Data 360 identifies the relevant real-time data graphs for the individual and agent, retrieves profile memories and conversation data from them, applies governance filters, and returns the result in a format optimized for LLM consumption, combining customer records, memory, and any attached context packs. A context pack tells Agent Memory what data a task needs, and Agent Memory returns the matching records or documents. You attach context packs to an agent in Data 360 or from an AI client through the Data 360 MCP server. Data 360 uses Salesforce Catalog to check a context pack's data needs, so set up the catalog before you build context packs.

Because Agent Memory queries the data for the agent and returns only the context the task needs, the agent responds faster and uses fewer tokens than when it queries data directly. Agents built outside Agentforce can retrieve the same governed context through MCP tools.

Changes to systems of record go through each system's own permissions, through governed tools that the agent invokes.

#### Business Semantics

Agent Memory draws its business semantics from Salesforce Catalog, a registry of your org's metadata, including objects, fields, permissions, and business logic. Data 360 ingests and indexes that metadata and enriches it with generative AI, so agents can work in your business's terms rather than raw API names.

#### Governance and Provenance

Security enforcement happens before context reaches the model, not in the LLM. Object-level, field-level, and record-level security apply to all operations. Conversation data is limited to sessions the agent participates in, and the platform confirms the session's participants before returning data, so a missing or mismatched identity returns nothing. Semantic memory (profile facts and preferences) is scoped to the customer and is available to any agent serving that customer, not only the agent that captured it. For encryption, residency, and subject-rights handling across Data 360, see the [Data 360 Security Architecture guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html).

Agent Memory records provenance: the context used, the policy decisions applied, and the query or tool execution.

## Extensibility

This section covers two ways to extend Data 360 beyond its built-in features. It starts with custom code that runs on the platform, then covers bringing your own AI models.

### Extending Data 360 with Custom Code

Code Extension, also called Bring Your Own Code (BYOC), lets pro-code users run custom Python logic directly within the Data 360 environment, alongside the declarative and low-code features. You can use it to extend core Data 360 capabilities such as Batch Data Transforms and custom chunking in the search index pipeline.

Code Extension supports two primary execution models, each suited to a different architectural need:

* **Script Model**:
  * **Purpose**: For custom logic that needs direct interaction with the Data 360 Lakehouse.
  * **Functionality**: Customers write full Python scripts using the Code Extension SDK, enabling read and write access to the Lakehouse via SDK APIs. Scripts can read from multiple Data 360 objects, apply complex processing logic, and write results back to target objects. Scripts suit complex data preparation, bespoke data manipulation, custom decryption logic, parsing of nested legacy formats (for example, XML), and complex financial calculations.
* **Function Model**:
  * **Purpose**: Analogous to a serverless function, for modular, stateless computations invoked from existing Data 360 pipelines (for example, custom chunking in the search index pipeline).
  * **Functionality**: Customer-provided functions take input, compute, and return output. They are stateless and have no direct Lakehouse access. Example use cases include chunking by HTML tags to preserve structural context, chunking by speaker turns to maintain conversational flow, or chunking by slide to retain presentation context. These help Agentforce agents retrieve the correct context from complex document structures.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/extending-data-cloud-with-code-integrated-data-journey.png" alt="Code Extension runs isolated customer code across the pipeline, from authoring and deployment to invocation and monitoring.">

Both models run custom code in an isolated environment for each tenant, so one tenant's code cannot affect another's or reach their data. The full set of controls (isolation, least-privilege access, network protection, pre-execution policy checks, and monitoring) is covered in the "Securing Custom Code with Code Extension" section of the [Data 360 Security Architecture guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html).

#### Securely Integrating External Calls

Beyond extending internal Data 360 features, Code Extension can invoke external services directly from within the Data 360 execution environment. Using the Data 360 SDK, scripts can call generative AI models and predictive models deployed in AI Models, and functions can call generative AI models. Salesforce treats these calls as high-trust and sends them only over controlled, authenticated, and encrypted channels. Custom code can reach only registered destinations, not the public internet.

#### Developer Experience and Operational Visibility

Code Extension supports the development lifecycle in three ways:

* **External Authoring and Debugging**: Developers can craft and debug Python code in familiar environments like VSCode, using the SDK.
* **Flexible Deployment**: Custom code can be packaged and deployed using SDK utilities, the Data 360 UI, or API, enabling integration into CI/CD.
* **Operational Logs**: Access to detailed execution logs provides transparency and aids troubleshooting in production.

### Extending Data 360 by Bringing Your Own AI Models

Enterprises already run models outside Salesforce. These include credit risk scoring, churn propensity, product recommendation, and next-best-action models in SageMaker, Vertex AI, Databricks, or custom Python environments, plus fine-tuned LLMs in their own accounts. Earlier approaches to connecting them relied on bespoke API layers and extract, transform, and load (ETL) pipelines, which duplicate data and add latency and governance overhead.

Data 360 offers two ways to avoid data duplication. A predictive model's scores can flow into Flow, Apex, and Query APIs without copying data out. A generative model can stand in for a Salesforce-provided one in Agentforce, which matters when Salesforce doesn't offer the model you need, you've fine-tuned your own model, or your model must run in your own provider account.

Bring Your Own Model (BYOM) enables direct invocation of externally trained models within Salesforce workflows, Apex logic, and automation tools. It invokes these models without moving or replicating data. Through zero-copy federation, Data 360 is the governed single source of truth and exposes harmonized Customer 360 data for inference at external endpoints. Prediction outputs flow back in real time.

Because BYOM decouples model development, governed data, and consumption layers, it preserves platform independence, reduces integration complexity, and accelerates AI deployment. BYOM model invocations are high-trust and travel only over controlled, authenticated, and encrypted channels.

Data 360 provides the unified customer data foundation, and AI Models orchestrates connections to external ML platforms (SageMaker, Vertex AI, or custom endpoints). External models run inference in real-time, batch, or streaming modes. Flow, Apex, and Query APIs consume the outputs to deliver personalized, automated, and analytical insights across Sales, Service, Marketing, and Industry Clouds.

Besides BYOM, the AI Models tab includes a no-code Model Builder for building predictive models natively within Data 360. Data 360 also includes AI functions, such as AI\_SENTIMENT and AI\_CLASSIFY, that bring sentiment analysis and text classification directly into Data 360 SQL queries, which you can run in Query Editor or through the Query API.

Bring Your Own LLM (BYO-LLM) applies the BYOM mechanism to generative models. It lets you invoke external LLMs directly and use them in the Agentforce Platform in place of Salesforce-provided models. All BYO-LLM requests route through the LLM Gateway in the Einstein Trust Layer, which applies PII masking (if enabled; masking is turned off for agents), toxicity detection, audit trail logging (if generative AI data collection is enabled), and TLS-encrypted communication regardless of which external LLM is used.

## Data Collaboration

This section covers how Data 360 shares data across business units and organizations, and how it works with Informatica.

Enterprises face two major architectural challenges:

* **Intra-Enterprise Fragmentation**: Large organizations often use multiple Salesforce orgs (segmented by region, business unit, or historical acquisition) and many other data systems. This fragmentation creates internal data silos that prevent a single, trusted customer view for real-time engagement across the business. The challenge is to unify this data without physically consolidating or duplicating it across all systems, and while keeping governance intact.
* **Cross-Enterprise Collaboration**: Companies often need to share data with partners and suppliers for joint marketing, measurement, and business intelligence. The challenge is enabling this collaboration while protecting sensitive, proprietary data, adhering to privacy regulations such as GDPR and CCPA, and respecting competitive boundaries.

Data 360 addresses both challenges with a zero-copy framework built on sharing access and insights instead of moving or duplicating data.

### Data 360 Collaboration Mechanisms

Data 360 offers three collaboration mechanisms, each serving a different purpose. The right choice depends on whether the goal is centralized unification (Data Cloud One), selective cross-instance exchange (Data Sharing between Data 360 instances), or privacy-preserving collaboration across organizational boundaries (Clean Rooms). For help choosing between a single Data Cloud One cluster, multiple independent Data 360 orgs, or multiple clusters, see [Applying a Multi-Org Strategy](https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html#applying-a-multi-org-strategy) in the Data 360 Provisioning decision guide.

#### Internal Enterprise Enablement with Data Cloud One

Data Cloud One is the foundational architectural solution for enterprises that run multiple Salesforce orgs. It goes beyond data sharing to establish a single, trusted customer view and enable the full Data 360 platform capabilities across the organization.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/internal-enterprise-enablement-data-cloud-one.png" alt="Data Cloud One: a Home Org sharing data spaces with two Companion Orgs.">

Data Cloud One centers on a designated Home Org Data 360 instance, the central authority for data management and for building the unified individual profile. The Home Org is the org that Data 360 is provisioned on. A Data Cloud One connection is established between Data 360 and other Salesforce orgs, called Companion Orgs. As part of the Data Cloud One connection, Data 360 shares one or more of its data spaces with each companion org, which provides access to both data and metadata in each shared data space. It works through a zero-copy federation model and cross-org metadata synchronization.

Companion Orgs can also use the Home Org Data 360 instance for their own activation, personalization, and intelligence needs. Every business unit then activates against the same governed, unified individual profile, which eliminates internal data fragmentation and increases the return on the core Data 360 implementation.

#### Data Sharing Between Data 360 Orgs

For distributed internal environments (where full centralization is not feasible) and for collaboration with trusted external partners, Data 360-to-Data 360 data sharing connects independent Data 360 instances.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/data-sharing-between-orgs-zero-copy.png" alt="Zero-copy data sharing: a Data Share in Home Org 1 shares DMOs to a Data Share Target in Home Org 2.">

Zero-copy sharing connects separate Data 360 tenants, provisioned on different Salesforce orgs, so they can securely exchange data objects (DLOs, DMOs, and CIOs). Once connected, the entire data object becomes accessible in the recipient Data 360. An administrator in the recipient Data 360 can then set governance rules to manage user access to this data.

#### Privacy-First Collaboration with Data 360 Clean Room Collaboration

When collaboration requires the highest levels of privacy and compliance, or when competitive concerns forbid sharing raw data, Data 360 Clean Rooms let two data owners jointly analyze data and derive insights without exposing the underlying sensitive data.

Architecturally, Data 360 Clean Room Collaboration is built on top of the Zero-Copy Sharing framework used by Data 360-to-Data 360 data sharing, with additional layers of governance and computational constraints applied. Each party hashes sensitive data with SHA256 before it enters the clean room, and collaborators run permitted queries on each other's data without exposing raw records.

Because Clean Rooms are built into Data 360, preparing data for a collaboration uses standard Data 360 steps: ingesting the data, mapping DLOs to DMOs, and creating segments. Data that isn't in Data 360 doesn't have to be ingested first: you can use zero copy to associate its metadata with a clean room. Collaborations are established either through the AppExchange, where providers publish Clean Room packages for consumers to discover and install, or through an Allow-List model for direct peer-to-peer invitations between known organizations.

For the privacy-enhancing mechanics (query-limiting use case templates, minimum-aggregation thresholds, and the full set of industry use cases), see the dedicated [Data 360 Clean Rooms guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-cleanrooms.html).

### Data 360 and Informatica Integration

Informatica Intelligent Data Management Cloud (IDMC) handles data integration, classification, governance, data quality, and ongoing data maintenance, and delivers trusted, cleansed data that Data 360 can activate.

Informatica Master Data Management (MDM) creates a golden record: clean, enriched, and deduplicated master records that act as a single source of truth. Data 360 identity resolution complements MDM rather than replacing it. Your MDM manages the master data, and Data 360 unified profiles act as the activation layer that makes that data actionable.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/salesforce-platform-data360/data360-informatica.png" alt="Informatica and Data 360 layers over enterprise data and systems, both feeding Activate Everywhere.">

## Conclusion

Agents act on the context they're given, and that context is spread across Salesforce and external data platforms. Data 360 addresses this fragmentation. It unifies, processes, and activates customer data at scale, uses Data Federation to reach external data without copying it, and supplies trusted, governed context to agents, applications, and flows.

Data Organization gives you a harmonized view from DLOs (including unstructured data) to DMOs, all secured within partitioned data spaces. Near real-time processing runs on an incremental change-processing architecture, which handles only what changed and so cuts cost.

Code Extension lets you securely run custom Python logic as Scripts or isolated Functions. A data governance framework built on attribute-based access control enforces granular security and dynamic data masking. Segmentation and activation then turn unified individual profiles into multi-channel, real-time engagement.

For agents, what matters is the context Data 360 assembles when they need it. Unified Query provides real-time access to unified data, including hybrid structured and unstructured search with Hyper acceleration. Governance applies as Data 360 serves the data. Retrieval-augmented generation workflows and multi-turn, action-oriented agent work then run on current, governed context.
