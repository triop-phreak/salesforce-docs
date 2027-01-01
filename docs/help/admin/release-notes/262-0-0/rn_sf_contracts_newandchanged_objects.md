---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68bf97063c8b85848e6033ceb208e88a58ed2e4cc826ce8decbeac1ebbcfb6fd
title: New and Changed Objects in Document Generation and Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_contracts_newandchanged_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_newandchanged_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2acc7f3fe45c9c6c4f0bad91ea2f02dd40635e2160a2492977db532e80e526
description: Do more with these new and changed Document Generation and Contracts objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Document Generation and Contracts

Do more with these new and changed Document Generation and Contracts objects.

Store requirements for specific use cases, such as associating an LLM model with a template for extracting contract details

Use the new AdditionalUseCaseInput field on the existing ContextUseCaseMapping object.

Specify the mode of document extraction

Use the new ExtractionMode field on the existing ContractExtractionResult object.

Specify the Document AI configuration used to extract documents in bulk

Use the new DocumentAIConfiguration field on the existing ContractExtractionResult object.

Store the unique identifier of the Document AI job that generated the extraction result

Use the new DocumentAIJobIdentifier field on the existing ContractExtractionResult object.

Store the unique identifier of the source document in a connected external repository

Use the new SourceDocumentIdentifier field on the existing ContractExtractionResult object.

Identify the sequence number of a sub-batch within a larger batch extraction job

Use the new SubBatchJobSequence field on the existing ContractExtractionResult object.

Localize date, time, currency, and text formats in generated documents

Use the new IsLocalizationEnabled field on the existing DocumentGenerationProcess object.

Route document generation through Large File Size infrastructure

Use the new ShouldUseLargeFileSizeProc field on the existing DocumentGenerationProcess object.

Generate an update table of contents for your document

Use the new IsTocUpdateRequired field on the existing DocumentGenerationProcess object.