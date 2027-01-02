---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f3d28d1b91ab0ffc72ed20afb9ffeddb5bc7fc94b86c2d6521c8b7871c427f06
title: MuleSoft Vectors Connector 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-vectors-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/mulesoft-vectors-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45c27919a676883c33e518ec4d378293bbc144f15f17d7ce752e23f50a5fce6e
description: MuleSoft Documentation Site
products:
  - MuleSoft Vectors Connector
release: "1.1"
latest: true
---
---
product: MuleSoft Vectors Connector
version: 1.1
is-latest-version: true
---

# MuleSoft Vectors Connector 1.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for MuleSoft Vectors (MuleSoft Vectors Connector) provides access to a broad
number of external vector stores and databases. MuleSoft Vectors Connector can be used with other
connectors (for example, MuleSoft Inference Connector or Einstein AI Connector) and provides
seamless access to vector stores for implementing smarter search or Retrieval Augmented Generation
(RAG) use cases.

For information about compatibility and fixed issues, see the MuleSoft Vectors Connector release
notes.

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Code Builder or Anypoint Studio

Before creating an app, you must have:

- Java 17 (required for compilation and runtime)

- Apache Maven

- Credentials to access the MuleSoft Vectors Connector target resources

- Anypoint Platform

- The latest versions of Anypoint Code Builder or Anypoint Studio

## Key Features

MuleSoft Vectors Connector provides:

- Accelerated AI-powered application development

- Simplified vector database integration

- Easy-to-build semantic search and RAG experiences without managing complex vector infrastructure

> [!NOTE] Data is processed in in-memory, so if you do parallel processing (such as running multiple
> flows in one go), you might encounter an out-of-memory issue. For example, if you process 1 MB
> files in three flows, around 3 MB files will be loaded in-memory. This is due to the nature of
> Apache Tika and LangChain4j libraries.

## Supported Vector Stores

MuleSoft Vectors Connector supports these vector stores:

- Azure AI Search (beta)

- Chroma (beta)

- Milvus (beta)

- OpenSearch (beta)

- PGVector (beta)

  > [!NOTE] PGVector is not FIPS-compliant.

- Pinecone (beta)

- Qdrant (beta)

- MongoDB Atlas (beta)

- Ephemeral File (beta)

### Supported Operations by Vector Stores

This table provides a detailed view of operation support across all vector stores:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Vector Store</th><th>Storing Metadata</th><th>Filtering by Metadata</th><th>Removing Embeddings</th><th>List All Embeddings</th></tr></thead><tbody><tr><td><p><strong>Azure AI Search</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>Chroma</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>Milvus</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>OpenSearch</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p><strong>PGVector</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>Pinecone</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Qdrant</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>MongoDB Atlas</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>Ephemeral File</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr></tbody></table>

## Supported Model Providers

MuleSoft Vectors Connector supports these model providers to generate embeddings:

- Azure OpenAI

- Azure Vision AI (beta)

- Einstein

- Hugging Face (beta)

- Mistral AI (beta)

- Nomic (beta)

- Ollama (beta)

- OpenAI

### Supported Embedding Types by Model Providers

This table provides a detailed view of embedding type support across all model providers:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Model Provider</th><th>Text Embedding</th><th>Image Embedding</th><th>Video Embedding</th></tr></thead><tbody><tr><td><p><strong>Azure OpenAI</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Azure Vision AI</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Einstein</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Hugging Face</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Mistral AI</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Nomic</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>Ollama</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p><strong>OpenAI</strong></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr></tbody></table>

> [!NOTE] To keep pace with the rapidly evolving AI landscape, certain vector stores and LLMs are
> marked as beta. These are early-stage integrations that may change based on stability, demand, or
> provider updates. You can explore them but should do so with awareness that support might be
> limited and subject to change.

## Supported Storage Options

- **Local**: Load data from application local storage

- [**Azure Blob Storage**](https://docs.mulesoft.com/azure-data-lake-storage-connector/latest/): Load data from Azure
  Blob Storage containers

- [**Amazon S3**](https://docs.mulesoft.com/amazon-s3-connector/latest/): Load data from Amazon S3 buckets

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/mulesoft-vectors-connector/latest/mulesoft-vectors-connector-studio) or
[Anypoint Code Builder](https://docs.mulesoft.com/mulesoft-vectors-connector/latest/mulesoft-vectors-connector-config-acb).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)

- [Using Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [MuleSoft Vectors - Additional Configuration Information](https://docs.mulesoft.com/mulesoft-vectors-connector/latest/mulesoft-vectors-additional-config)

- [MuleSoft Vectors Connector Reference](https://docs.mulesoft.com/mulesoft-vectors-connector/latest/mulesoft-vectors-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
