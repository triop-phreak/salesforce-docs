---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b293441a5e5bf48ad59dcdbf7e7811651946dda3a77e013e791aaa9a284ac9c
title: Data 360 Glossary of Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_glossary_guide.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01e33bde757543188d10a4b5c4dd46897a6b9a214cfbefdb6006652d20ed8963
description: Learn the definition of terms associated with Data 360.
products:
  - Data 360
release: "264"
---
# Data 360 Glossary of Terms

Learn the definition of terms associated with Data 360.

[A](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [B](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [C](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [D](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [E](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [F](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [G](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [H](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [I](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [J](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [K](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [L](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [M](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [N](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [O](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [P](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [Q](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [R](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [S](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [T](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [U](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [W](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) | [Z](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&release=264.0.0&type=5) |

This glossary defines terms that appear throughout the Data 360 user interface and documentation.

## A

Activation

The process that publishes a segment to activation platforms (targets).

Activation Membership

The grouping of fields from different DMOs to include in an activation.

Activation Target

The location, including authentication and authorization information, where a segment’s data is being sent to during activation, for example, Marketing Cloud Engagement.

Aggregate Node

A node in a batch data transform that rolls data up to a higher level of granularity or hierarchy, using a calculation such as sum, average, count, min, max, or unique.

AI Models

A workspace for building, connecting, managing, and operationalizing predictive and generative AI models using Data 360. You can use model outputs across Salesforce for predictions, insights, and business processes. Formerly known as Einstein Studio.

Allowlist

A list of email addresses, IP addresses, or domains that are permitted access to a resource. For example, an allowlist controls the IP addresses that can access a Data 360 instance.

Anonymous Data

The data that isn’t associated with a specific person or account, such as mobile ad ID, first-party cookies, and hashed email addresses. Sometimes referred to as unknown data. Profiles in Data 360 can be anonymous or known.

Amazon S3 (Amazon Simple Storage Service)

A service offered by Amazon Web Services (AWS) that provides object storage through a web service interface. Also referred to as Cloud Storage or Cloud File Storage.

API Access

The ability to allow calls to or from your instance of Data 360 outside of the user interface.

API Calls

Specific operations that client applications can invoke at run time to perform certain tasks. For example, query data, obtain metadata, run utilities, trigger events, and pull or push data to a data center.

API Name

The specific, unique name that identifies a Data 360 object, field, segment, or insight within an API call.

Attribute Library

A panel in the segment builder that lists the direct and related attributes you can use in a segment or save as an attribute shortcut. In a container, it lists attributes on objects up to five relationships away from the container object.

Attribute Library Metadata (ALM)

The model of every relationship between objects in your Data 360 data graph. Attribute library metadata determines the paths between objects available for segmentation and activation.

Attributes

The information or data found in DMOs. For segmentation, Data 360 offers two types of attributes: Direct (1:1) and Related (1:N). This evaluation originates from the object that was selected for Segment On.

- **Direct attributes (1:1)**: Attributes that have only one value for a record in the Segment On object. For example, if Individual DMO is selected as Segment On, then Individual.First Name or Individual.Gender attributes are listed as direct attributes. Additionally, all attributes from other DMOs that are related to Individual with a relationship cardinality of 1:1 are direct attributes.
- **Related attributes (1:N)**: Attributes that have one or more values for a record in the Segment On object. For example, if Individual DMO is selected as Segment On, then Contact Point Email.Is Active or Sales Order.Grand Total Amount attributes are listed as related attributes.

Audience

A marketing term that refers to the collection of individuals (and their data) that can be used for various purposes within an activation target, like Marketing Cloud Engagement. Similar to a segment.

## B

Base Data Type

The underlying, fundamental data format that represents how data is physically stored and processed. Common base data types include Boolean, Currency, Date, Number, and Text/String.

Business Data Type

A semantic layer that describes how data should be interpreted and processed for a specific business purpose. While the underlying storage format is the same, the business data type enables more specialized handling. For example, Email, Phone, and URL are all stored as Text at the base level. 

Business to Business (B2B)

Businesses that market to other businesses.

Business to Consumer (B2C)

Businesses that market to consumers or customers.

Blocklist

A list of email addresses, IP addresses, or domains that are denied access to a resource.

Bring Your Own Key (BYOK)

An encryption option that uses customer-supplied key material in Salesforce without requiring an AWS Key Management Service (KMS) account.

Bring Your Own Model (BYOM)

A capability for connecting machine learning models built outside Salesforce to Data 360 without copying data. Supported external platforms include Amazon SageMaker, Google Cloud Vertex AI, and Databricks.

Business Unit

A hierarchical administrative structure within Marketing Cloud Engagement that allows control over the access to, and the sharing of, information by defined user roles. Associated terms:

- **Parent Business Unit (EID)**: A Marketing Cloud Engagement account identified by a unique identifier called an EID.
- **Child Business Unit (MID)**: Business units in the same Marketing Cloud Engagement account. A MID is a unique identifier of a business unit.

## C

Calculated Insight (CI)

A tool in Data 360 that queries, transforms, and creates complex calculations based on stored data.

Calculated Insight Object (CIO)

A data model object created after a calculated insight is processed. CIOs can be viewed in Data Explorer.

Category

A data type grouping that is selected when importing data into Data 360. Categories can’t be edited after ingestion. Available categories include:

- **Profile**: Consumer, business, account, or employee data.
- **Engagement**: Time-based data.
- **Other**: Data that doesn’t fit into either profile or engagement, for example, product data.

Chunk Data Model Object

A data model object that stores chunked fields.

Chunking

The process of breaking unstructured data into manageable, semantically meaningful chunks that can then be turned into vector embeddings. Chunking strategies vary depending on the context of the content being chunked.

Citations

Citations link AI-generated responses to the grounding sources that the LLM used to generate the response. Use citations to verify the validity of the source data and identify potential inaccuracies or hallucinations in the generated responses.

Clean Room Consumer

An advertiser that collaborates with a provider in a clean room to gain insights and find audiences for its products. Consumers map their data to the provider's collaboration template and run the permitted queries on the combined dataset.

Clean Room Package

A bundle of collaboration templates that a clean room provider distributes on AppExchange or the Data 360 Collaboration Network (DCN) so that consumers can download it and start a collaboration.

Clean Room Provider

A publisher or company that owns a platform or data and offers use cases for clean room collaborations. Providers specify the data to share, the permitted queries, and the privacy rules for each use case in a collaboration template.

Clean Rooms

Secure, privacy-focused environments designed for data collaboration. They enable multiple legal data owners to securely join and analyze their collective datasets using privacy-enhancing technologies, such as private joins, without sharing the underlying raw data.

Code Extensions

A capability that enables developers to extend Data 360 functionality through custom code development. For example, you can use code extension to create custom batch transforms. This enables organizations to implement tailored data-processing workflows to meet specific business requirements.

Collaboration Template

A specification that defines the terms of a clean room collaboration, including the required data fields, the permitted SQL queries, and the privacy rules. Providers write custom templates in JSON or use Salesforce-provided ones to offer use cases to consumers.

Communication Capping

A set of configurable thresholds, frequencies, and rules that limit how often a customer, lead, or prospect can be contacted over a given period, to support compliance and prevent message fatigue.

Composite Key

A primary key made up of multiple fields from your source data. Composite keys are generated by adding a formula during data ingestion.

Connect REST API

A Salesforce REST API that provides programmatic access to Data 360 operations such as querying customer data, activating audiences, and managing data pipelines.

Consent Management

The process of capturing and managing consumer consent, including data accessibility, data usage, and deletion.

Contact Point

A DMO that stores a specific point of contact for an individual, such as a phone number, email address, or mailing address, used for engagement and identity resolution.

Content Viewer

A display widget that renders content in a standard, consistent format regardless of its source. The content viewer is included with Data 360's Data Explorer, Service Cloud's Enterprise Knowledge component, as well as Agentforce citations.

Cookie

A small amount of data generated by a website and saved by a web browser. Its purpose is to remember information about the website viewer, similar to a preference file created by a software application. While cookies serve many functions, their most common purpose is to store login information for a specific site.

CRM Analytics

A data analysis and visualization service for Salesforce CRM that provides users with actionable insights and AI-driven analytics right in their workflow.

Customer 360 Data Model

The standard, canonical data model used for Data 360 to help with interoperability across systems. The model defines the standard subject areas, objects, fields, metadata, and relationships to ensure consistency across applications and business processes.

Customer Data Platform (CDP)

A platform or software that stores and manages data across systems to create a unified customer database.

Customer Managed Keys (CMK)

An encryption key management option in Shield Platform Encryption that uses keys created by Salesforce to encrypt data at rest in Data 360.

Customer Relationship Management (CRM)

A technology for managing all of a company’s relationships and interactions with customers and potential customers.

## D

Data 360

A product used to organize and unify data across Salesforce and other external data sources. After data has been ingested or connected into Data 360, it can be used across Salesforce applications and beyond. Previous product branding includes: Data Cloud, Customer Data Platform, Customer Data Cloud, Salesforce CDP, and Customer 360 Audiences.

Data Cloud Architect

A standard Data 360 permission set that includes permissions to the Data 360 Setup page where administrators configure data sources and create data kits.

Data 360 Enrichment

An enrichment queries or copies the data stored in Data 360 into an org. The two types of enrichments include copy fields and related lists.

Data Action

A process that triggers an action based on data received from a streaming insight. Data actions require data action targets.

Data Action Target

A record that stores authentication and authorization information for a given platform. Supported targets include webhooks and Salesforce CRM.

Data Architecture

A structure for organizing (or the standards that govern) how data is collected, arranged, integrated, and used in data systems.

Data Bundle

A collection of data streams that are automatically mapped to DMOs, for example, a Salesforce CRM bundle. Also called a starter data bundle in reference to Marketing Cloud Engagement.

Data Capture

The methodology by which an enterprise captures data from various systems, whether that is through pixel-based tagging, manual upload, or API.

Data Collection

The ability to acquire data from many different systems and sources.

Data Connector

A specialized data stream that communicates with external sources to transmit data into Data 360.

Data Explorer

A tool in Data 360 that allows users to view data from a DMO, DLO, or in a CIO.

Data Extension (DE)

A table in a source system that stores structured data with defined attributes and data types, importable into Data 360 through the Engagement connector. A data extension shared across multiple business units is a Shared Data Extension.

Data Federation

The process of querying data across multiple external sources without physically moving or duplicating the source data. Data 360 supports two data federation methods: Query Federation and File Federation.

Query Federation

A data federation method where Data 360 sends queries to an external source at run time and retrieves results directly, without caching or storing source data locally. Data 360 supports two types of query federation: the default method, also known as live query federation, and accelerated query federation.

Accelerated Query Federation

A data federation method in which Data 360 maintains a periodically refreshed local cache of external data and runs queries against that cache rather than the live source system.

File Federation

A data federation method where Data 360 reads data files in external storage systems through virtual tables, without ingesting and storing the source data in Data 360.

Data Governance

The initiative a company takes to create and enforce a set of rules and policies regarding its data. These policies cover issues such as: Assigning accountability to employees responsible for data assets; granting or restricting access to data, as needed.

Data Graph

A grouping of data created by combining and transforming normalized table data from DMOs into new, materialized views. You can make fewer calls, and queries respond in near real-time, because the data is precalculated.

Data Kit

A portable and customized bundle of packageable metadata, created within Data 360 to streamline the package creation and installation process. Data 360 objects, such as metadata, relationships, and other components, can be wrapped together with a few easy clicks.

Data Lake

A repository of all types of enterprise data, including raw copies of source system data and transformed data used for tasks such as reporting, visualization, analytics, and machine learning.

Data Lake Object (DLO)

Storage containers within the data lake for the data ingested into all data streams within Data 360.

Data Lakehouse

A data architecture that combines the storage scale and schema flexibility of a data lake with the query performance and management capabilities of a data warehouse.

Data Lens

A visual interface embedded in Data 360 features that queries and charts data without creating a static report.

Data Lineage

A traceable record of how data flows between objects across the Salesforce platform, showing each object's upstream sources and downstream dependencies.

Data Mapping

The process of associating (mapping) data lake objects (DLOs) to DMOs after data has been ingested into Data 360. Only mapped fields and objects with relationships can be used for segmentation and activation.

Data Model

A way to organize and standardize data elements, and to add and edit data relationships. Data model is also a tab within Data 360 where a user can create custom DMOs and view existing DMOs.

Data Model Objects (DMOs)

A grouping of data (made up of attributes) created from data streams, insights, and other sources. DMOs can be standard or can be custom, based on business need. Common standard DMOs include sales orders, account, party identification, email engagement, and so on. DMOs can be:

- **Virtual**: A view into a data lake object.
- **Physical**: An actual grouping of data found in Data 360.

Data Share

A collection of DLOs, DMOs, and CIOs that an external platform can query without moving the data out of Data 360.

Data Share Target (DST)

A record that stores the connection and authentication details used to connect a data share to an external platform.

Data Source

Any system with which you can exchange data.

Data Space

A data space is a logical partition to organize your data for profile unification, insights, and marketing in Data 360.

Data Stream

A data source brought into Data 360. For example, a Marketing Cloud Engagement customer data extension. These data streams can be based on batched data or streaming data streams.

Data Transform

A process that combines, shapes, cleans, and preps your data directly in Data 360. Batch data transforms run on a schedule or on demand; streaming data transforms process records continuously as they change.

Data Type

The type and format of source data ingested, specifically text, number, and datetime.

Database

An organized collection of structured information (data) typically stored in a computer system. A persistent database stores data for a long time, for example storing customer purchase data for several years.

Deep Fusion Ranker (DFR)

A search ranking model that combines query text analysis with traditional relevance signals, including vector similarity, keyword matches, popularity, and recency. Using deep learning and transformer architectures, it evaluates signal interactions and manages missing or noisy data to deliver consistent search results.

Device ID

The unique identifier used for electronic devices. DMPs and customer data platforms can use these identifiers to relate devices (TVs, connected devices, smartwatches, and others) to a "person-based" ID.

Dimension

A qualitative value used to categorize a measure. For example, if you want to see every customer’s total amount spent, the customer ID could be a dimension associated with the measure of the total amount spent.

Document AI

A document-processing service that applies large language models to extract structured field values from unstructured documents such as invoices, resumes, and purchase orders.

Dynamic Filter

With a dynamic filter, the prompt template specifies the filter value at run time. In Prompt Builder, when you configure a retriever in a prompt template, a dynamic filter in the retriever is mapped to a prompt input that gets resolved at run time. 

Dynamic Retriever

A dynamic retriever defines a placeholder variable for a value that’s specified in a prompt template at run time.

## E

Email Engagement

A DMO that stores data captured from your source systems about an email engagement, such as an email open or click.

Endpoint

Any final system where customer data is sent to, which is usually where that data is used for targeting. Common endpoints include Facebook and other social media platforms, Marketing Cloud Engagement, Demand Side Platforms, and so on.

Engagement Events

A usage metric that determines billing for Customer Data Platform license orgs, calculated by summing all records in data lake objects (DLOs) categorized as Engagement or Other.

Ensemble Retriever

A collection of individual retrievers. When you run an ensemble retriever, it executes the individual retrievers, combines their results into a single list, reranks the list according to relevance to the search request, and returns the most relevant information to the prompt template or agent.

Entity Relationship Diagram (ERD)

A visual representation of DMOs in Data 360 and their relationships, used to plan data mappings and understand data structure.

Expression

A combination of clauses, operators, variables, and values. You use a SOQL expression to query the Salesforce data model.

Extensibility

An engineering and system design principle that allows for future growth by allowing for the easy development and sharing of key capabilities and functionality.

External Activation Target

An activation target that publishes segments to an external activation platform account, including platforms installed from AppExchange, and Google Ads, Meta, or Amazon Ads platforms.

External Activation Platform

A third-party platform, such as Google Ads, Meta, Amazon Ads, or an AppExchange partner platform, that receives published segments from Data 360. You need an external activation target to connect Data 360 to an external activation platform.

External Data Lake Object (DLO)

A storage container with metadata for the data federated from an external data source. An external DLO acts as a reference, pointing to the data physically stored in an external data source.

External Key Management (EKM)

An encryption option that lets customers manage their root keys externally through an AWS key management service (KMS) account, keeping encryption keys outside the Salesforce platform.

## F

Field

A storage container for data. Used interchangeably with attribute. Associated terms that are used for field metadata include:

- Field API name
- Field description
- Field type
- Field properties

First-Party Data

Data that your company has collected directly from your audience, for example, a customer providing birthday or Social media followers who entered a contest with your company.

Foreign Key

A field in a table that refers to the primary key of another table. The foreign key links these two data tables together based on a data point, for example, a customer ID.

Fully Qualified Key

A fully qualified key (FQK) is a composite key that contains a source key and a key qualifier. Use FQKs to avoid key conflicts when data from different sources is harmonized in the Data 360 data model.

See also the definition for **Key Qualifier Fields**.

## G

Google Cloud Storage

A RESTful online file storage web service for storing and accessing data on the Google Cloud Platform infrastructure.

## H

Harmonization

The process of mapping ingested data into the Customer 360 Data Model.

Hashed Email (HEM)

A type of anonymous email that includes a unique key to anonymize email via a "SHA" or secure hash algorithm. There are various types of SHAs used for this purpose, including SHA-1 and SHA-256.

Hashed Phone

A type of anonymous phone number that includes a unique key to anonymize via an "SHA" or secure hash algorithm.

Hierarchical Aggregation

A segmentation capability that rolls up values, such as revenue, across parent and child accounts so you can filter segments on the aggregated result.

Hybrid Search

The process in which the results from a keyword search and vector search are merged and ranked to generate the most relevant response. Hybrid search generates two result sets, one based on keyword matching and the other based on semantic similarity. A hybrid search fusion ranker model then reranks these results into a single ranking to be used in Retrieval Augmented Generation (RAG).

Hybrid Search Autodrop

Hybrid search autodrop dynamically filters out results that show a sharp decrease in relevance scores for a search query. This increases the precision of search results for your prompts and RAG use cases.

Hybrid Search Fusion Ranker

A fusion ranking model that reranks the merged results retrieved from Data 360 hybrid search to surface the most relevant results for a search query.

## I

Identity Boost

A data enrichment process that adds missing contact points, such as email addresses and phone numbers, to your first-party data through a clean room collaboration with a certified identity provider. You can activate the enriched data only to Ad Audiences partner platforms.

Identity Provider (IdP)

In Data 360 clean rooms, a certified partner that uses an identity graph to enrich a consumer’s first-party data by filling in missing contact points during an Identity Boost collaboration.

In authentication, a system or service that creates, maintains, and manages identity information, and verifies user or system credentials to grant access to external resources.

Identity Resolution

The process of identity management by matching and reconciling data about people into a comprehensive view called unified profiles. Identity resolution is powered by rulesets and creates unified and link objects.

Identity Resolution Rulesets

Rulesets are a combination of match and reconciliation rules used to combine source records to resolve identity and create unified profiles.

Ingestion

The process of importing data from multiple sources into Data 360.

Insights Builder

A tool that allows users to create insights with limited knowledge of SQL.

Installed Package

A managed or unmanaged package that has been uploaded into an org from another org or from AppExchange. A package is a collection of components and applications that are made available to other organizations through AppExchange or in another instance of Salesforce.

Instance

The cluster of software and hardware represented as a single logical server that hosts an organization's data and runs its applications.

Intelligent Context

A prompt-driven workspace that processes unstructured data and produces search index configurations tailored to a specific business context.

Interoperability

The ability of systems to easily connect and communicate with one another.

## J

Java Database Connectivity (JDBC)

An application programming interface for the programming language Java, which defines how a client accesses a database.

JavaScript Object Notation (JSON)

JSON is a lightweight format for transferring data.

Journey Builder

A Marketing Cloud Engagement feature that helps marketers create, send, track, and optimize the effectiveness of cross-channel customer journey campaigns.

## K

Key Qualifier Fields

Key qualifier fields are schema fields that are automatically added to DLOs and DMOs by Data 360. Key qualifier fields contain key qualifiers. Key qualifiers are values configured for key qualifier fields to identify the data source. Create and configure key qualifiers for each DLO field that contains either a primary key or a foreign key.

See also the definition for **Fully Qualified Key**.

Known Data

Data that most companies have about their customers such as postal addresses, mobile numbers, or email addresses. Often related to profiles.

## L

Label

A user-created name that identifies an object, field, or attribute.

Linear Fusion Ranker (LFR)

A customizable hybrid search ranking model that combines weighted and transformed scores from vector and keyword search. It supports configurable transformation functions, weights, and optional ranking factors, such as recency and popularity.

List Enrichment

An enrichment type that adds a related list of Data 360 records to each matching record in your org, based on a direct DMO relationship.

## M

Managed Package

A collection of application templates that you can bundle and distribute on AppExchange. Salesforce partners use managed packages to sell and deliver Data 360 applications to customers.

Marketing Cloud Intelligence

An AI-powered marketing intelligence engine formerly known as Datorama. Helps customers make smarter decisions by connecting and acting on all of their marketing data, investments, and KPIs. Acquired by Salesforce in 2018, part of the Marketing Cloud.

Marketing Cloud Personalization

A personalization and interaction management tool used to create relevant customer experiences. Formerly known as Interaction Studio and Evergage.

Match Rules

A set of rules used to link multiple records into a unified individual within identity resolution rulesets.

Measure

An aggregated value of attributes, like a customer’s total amount spent or an average order amount.

Metadata

Data that describes other data. Data 360 metadata relates to the fields, configurations, and code that make up your environment. Metadata can be imported into other instances of Salesforce, modified in the product interface, or edited via the Salesforce Metadata API.

Mobile Advertising Identifier (MAID)

A unique ID provisioned by mobile platforms such as Apple and Google's Android to assign a specific device ID to each device. Often used in external activation platforms, referring to a specific data field.

Mobile App

An application on iOS or Android.

Model Builder

A guided interface for building, training, and deploying predictive machine learning models that provide predictions based on business outcomes.

MuleSoft

Software for easily connecting disparate software applications within an enterprise so that they can share data and provide a unified view of the customer. Part of the Salesforce organization since 2018.

## N

Next Best Action

A customer-focused marketing paradigm that considers the different actions that can be taken for a specific customer and then decides on the ‘best’ one. This next action could be an offer based on both the customer’s interests and the marketing organization’s business objectives.

Next Best Offer

A customized offer that delivers the merchandise, services, or information the customer wants, at the right time, at the right price, and by their preferred communication channel.

Node

A UI option found in Insights Builder after Selecting Objects.

Notebook AI

A generative AI workspace that combines your business documents with enterprise data to research, summarize, and surface insights.

## O

Objects

A general term that references data found in a database. Within Data 360, used in relation to DMOs.

Object Manager

An admin tool for creating custom objects, using the schema builder, and viewing all objects stored in Data 360.

Org (Organization)

A deployment of Salesforce with a defined set of licensed users including a collection of data and metadata tied to a specific customer. It’s accessible by a defined set of Salesforce users. Each org is considered its own deployment of Salesforce.

## P

Package Manager

A tool in Salesforce Setup that packages components. See also installed package.

Party

A term that can refer to a subject area or a field in Data 360. Party reflects a unique identifier, like a driver’s license number or a contact ID in Salesforce.

Party Identification

A DMO that stores an identification record, such as a license or passport number, tied to a party.

Permission

A setting that grants a user access to a specific tool, function, or area in Salesforce.

Permission Set

A collection of permissions and settings that gives users access to specific tools and functions.

Population Count

The number of records or contacts identified in a segment within Data 360.

Point-of-Sale (POS)

A system that manages transaction data at the point of purchase, such as a retail store or grocery.

Predictive Model

A machine learning model built and scored in AI Models that predicts outcomes, such as churn risk or purchase likelihood, from your data.

Primary Key

An object’s unique identifier of a record, such as a customer email address or a product SKU. The relationship is made by matching the values of the foreign key in one table with the values of the primary key in another.

Private Connect

A networking capability that establishes secure, dedicated connectivity between Data 360 and supported external systems for data federation and related data access operations.

Process Definitions

Within data governance, process definitions refer to standardized workflows that manage data operations such as data streams, transformations, insights, segments, and identity resolution.

Profile Explorer

A tool within Data 360 in which a user can view Unified Individual profiles.

Push Notifications, Mobile

Push notifications are alerts that apps render on mobile device home screens when users aren’t using the app. These alerts can consist of text, icons, and sounds, depending on the device type.

## Q

Query

A request for data or information from a database table or combination of tables.

Query Editor

A tool to write and execute SQL queries in Data 360. You can build queries on DLOs, DMOs, CIOs, and data graphs.

## R

Real Time Interaction Management (RTIM)

Enterprise marketing technology that delivers contextually relevant experiences, value, and utility at the appropriate moment in the customer via preferred customer touchpoints. Salesforce offers this functionality in Marketing Cloud Personalization.

Reciprocal Rank Fusion (RRF)

A hybrid search ranking model that combines keyword and vector search results using a reciprocal ranking algorithm. It uses configurable weights and a decay parameter with a default k-value of 60 to balance search results, with optional adjustments for popularity and recency.

Reconciliation Rules

User-defined rules that determine which source the system uses when creating unified individual profiles. Options include: last updated, most frequent, or source priority.

Record Lineage

Metadata that describes where a record originated and how it is represented within Data 360 using lineage fields such as Data Source, Data Source Object, and Internal Organization.

Refresh

The publish mode for a segment or DMO. A full refresh publishes all records. An incremental refresh publishes only the records added, updated, or deleted since the last successful refresh.

Relational Data

Data whose organization is based on the relational model of data. This model organizes data into one or more tables (or “relations”) of rows and columns, with a unique key for each row.

Relationships

A connection between two objects or sets of data. Relationships include:

- **One-to-one (1:1)**: A link between the information in two tables, where each record in each table only appears one time. For example, a one-to-one relationship between employees and the cars they drive. See direct attributes.
- **One-to-many (1:N)**: A relationship between records in which one record in a table can be associated with one or more records in another table. For example, each customer can have many sales orders. See related attributes.

Related Object

A related object of a DMO shares defined cardinality relationships with the DMO. These relationships connect the DMOs in the Data 360 data model, making it easier to reference and organize data across different DMOs.

Retriever

A logical layer between the search service and knowledge retrieval-powered solutions, such as RAG (Retrieval Augmented Generation) implementations. It defines the runtime search and retrieval configuration for an application, agent, prompt templates, and other solution components. A retriever serves as a reusable, versioned, and packageable artifact that simplifies the setup of knowledge retrieval with search-based grounding for agents, Agentforce data libraries, prompt templates, with Apex, or in Flow.

Ruleset

A user-selected combination of match and reconciliation rules used to combine source records to resolve identity and create unified profiles. See identity resolution rulesets.

## S

Salesforce Advertising Studio

A product that helps you engage with your customers and prospects. It includes three applications: Advertising Audience, Journey Builder Advertising, and Lead Capture. You can use Advertising Studio to coordinate campaigns with social, mobile, sales, and customer service efforts.

Salesforce CRM

Within Data 360, Salesforce CRM refers to Sales Cloud and Service Cloud accounts.

Salesforce Data Pipelines

A product that can clean, transform, and enrich large volumes of data at scale.

Search Index Configuration

A process in Data 360 that generates chunks and vector embeddings from unstructured data.

Second-Party Data

Data provided by a partner or as the result of a relationship.

Secondary Index

A data structure built on top of a DLO to speed up data retrieval by creating shortcuts to specific data. It organizes data based on specified fields and allows the database to find records much faster, similar to how a book's index helps you find a topic quickly.

Segment

A group of records that share defined characteristics. Data 360 uses a segment to build an audience for activation. Data 360 supports four segment types: Standard Segment, Waterfall Segment, Real-Time Segment, and Dynamic Segment. A standard segment can reuse another segment's filters as an inner segment. That combination is a nested segment.

Standard Segment

A segment that filters a DMO to define an audience. You can publish it to activation targets on a standard schedule, with rapid publish, or manually.

Waterfall Segment

A segment that evaluates a prioritized list of existing segments and places each record in only the highest-priority segment it qualifies for. Waterfall segments produce mutually exclusive audiences, so each record receives only one offer in a campaign.

Real-Time Segment

A segment built on a real-time data graph that evaluates in milliseconds when requested. Real-time segments don't support exclusion criteria, nested batch segments (a nested standard segment), population counts, or manual publish.

Dynamic Segment

A segment that defines filter criteria with placeholders resolved at runtime, instead of storing membership in Segment Membership DMOs. Dynamic segments can't be scheduled or published from the Data 360 UI or Connect API. They run only when an API call triggers a broadcast flow.

Segment Canvas

The workspace where you select direct and related attributes to build and refine filter criteria for a segment.

Segment Membership

The set of profiles currently included in a segment. Data 360 stores segment membership in a DMO and updates it each time the segment is published.

Segments

A tab in Data 360 where marketers can create segments to send to activation targets.

Segment On

Within segmentation, segment on defines the target object used to build your segment.

Segment Publish

The process of reprocessing a segment on a schedule or when you select Publish Now. Each publish updates the segment membership DMO. An activation sends that membership to an activation target.

Segmentation

The ability to query data and split it out into groups based on different attributes or characteristics. For example, customer’s who have bought shoes in the last 30 days.

Source Priority

A reconciliation rule that ranks data sources from most to least preferred, so identity resolution selects a field's value from the highest-priority source.

Streaming Insights

Calculations and queries based on near real-time data. Streaming insights can be used to create data actions.

Structure Query Language (SQL)

Pronounced as either "sequel" or "S-Q-L”, SQL is a query language used for accessing and modifying information in a database. Insights are created using SQL in Data 360.

Structure Object Query Language (SOQL)

Similar to the standard Structured Query Language (SQL), SOQL is used to query the Salesforce data model. Data insights are created using SOQL in Data 360. SOQL is pronounced "so-quel" or "S-O-Q-L."

Structured Data

Information with a specific, consistent format that adheres to a schema. This data is organized into predefined tables, rows, and columns, making it easy to store, query, and analyze in a relational database. Common examples include CRM records (accounts, contacts, leads), e-commerce transactions, and other customer profile data.

Subject Area

A term used to group similar DMOs to aid in data modeling. Data 360 subject areas include party, engagement, loyalty, and so on.

## T

Tableau

Acquired by Salesforce in August 2019, Tableau is a powerful, secure, flexible data analytics platform.

Tenant

An organization in our service. Our multi-tenant architecture means that we have multiple orgs residing on the same app servers.

Tenant-Specific Endpoint (TSE)

A unique system-generated subdomain assigned to your tenant.

Third-Party Data

Any information collected by a group that doesn’t have a direct relationship with a user’s data.

Transform Node

A node in a batch data transform that applies one or more changes, such as combining columns or standardizing date formats, to reshape data.

## U

Unified Account

A unified profile object that consolidates account-level data from multiple sources into a single record, created through identity resolution rulesets.

Unified Individual

A unified profile object that consolidates individual data, such as first and last name, from multiple sources, created through identity resolution rulesets.

Unified Link

A DMO that links source records to their corresponding unified profile, so downstream processes can trace the source data.

Unified Profile

A profile that contains customer data reconciled across multiple sources as a single record using identity resolution rulesets.

Unmanaged Package

A collection of application templates that you can bundle and distribute as open-source projects. Use unmanaged packages to move Data 360 metadata between orgs or to provide a starting point for developers.

Unstructured Data

Data that doesn’t have a specific, consistent format and can’t be easily stored in a typical relational database. Common forms of unstructured data include chat transcripts, audio files, websites, legal documents, and other large texts, such as books.

Unstructured Data Lake Object (UDLO)

A DLO that references unstructured data stored in files within an external blob store, such as Amazon S3 or Google Cloud Storage.

Unstructured Data Model Object (UDMO)

A grouping of data (composed of attributes) created from UDLOs. Workloads in Data 360 consume unstructured data through UDMOs.

## V

Vector Data Model Object (VDMO)

A data model object that stores generated vector embeddings.

Vector Embedding

A numerical representation of unstructured data that machines can read. Vector embeddings measure the semantic similarity of different pieces of text, enabling accurate and relevant results in generative AI prompts and searches.

Vector Search

Also known as Semantic Search, involves retrieving semantically similar documents (or document chunks) given a search query. This is done by searching for vector embeddings that are close to the vector belonging to the query.

## W

Webhook

A type of API that allows web applications to communicate with each other based on events instead of requests. A webhook in web development is a method of augmenting or altering the behavior of a web page or web application with custom callbacks. Webhooks can be used as data action targets.

## Z

Zero Copy

A data access method in which Data 360 queries data directly in an external source system without copying it into Data 360 storage. There are various types of zero copy methods.