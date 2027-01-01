---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf85bb2dbb98d7e9a93cac98a9cb08ebc38093ef3f7f6db23137fdc1ec7ac6fd
title: Salesforce Object File Attachment Ingestion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_salesforce_object_file_attachment_ingestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_object_file_attachment_ingestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32c0aa62c693b937ec650aa472ccbeba4046580093b564324e9b96b51aaf09d5
description: When you set up file attachment ingestion, Data 360 ingests all files attached to CRM objects, regardless of when you created the connection to the CRM org and its data streams.
products:
  - Data 360
release: "264"
---
# Salesforce Object File Attachment Ingestion

When you set up file attachment ingestion, Data 360 ingests all files attached to CRM objects, regardless of when you created the connection to the CRM org and its data streams.

The relevant data streams are:

- [Content Document](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocument.htm?q=contentdocument): Represents documents uploaded to a library in Salesforce CRM.
- [Content Version](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversion.htm?q=contentdocument): Represents the specific version of a document in Salesforce CRM.
- [Content Document Link](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentlink.htm?q=contentdocument): Represents a link to users, groups, records, or libraries that the file is shared with.

You can ingest file attachments of the types listed under [Unstructured Data File Formats](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&language=en_US)

During setup, install a content bundle to deploy the three content data streams, and then create a search index to enable file attachment ingestion. The search index triggers an initial day-0 ingestion of up to 100,000 of the most recent historical files that were attached to the CRM object before you deployed the content bundle. This 100,000 limit applies to each CRM object, regardless of how many search indexes you create. After the initial ingestion, all new file attachments are incrementally ingested and relevant search indexes are automatically refreshed.

The **ContentDocument**, **ContentVersion**, and **ContentDocumentLink** data streams ingest metadata for all files. The 100,000 limit applies only to file content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

If you've been ingesting file attachments from CRM to Data 360 prior to July 2026, the **ContentVersion** data stream behaves differently from other CRM content data streams.

- **ContentDocument** and **ContentDocumentLink** (structured data) ingest all the content during the initial ingestion.
- **ContentVersion** (unstructured file content) ngests only file versions that you create or update after you create the data stream. To trigger historical file ingestion, delete the existing ContentVersion data stream and deploy the standard content\_bundle. Then, either create new Salesforce objects with file attachments or use the existing attachments to the existing Salesforce objects.
- File attachment ingestion doesn’t support full refresh or total replacement for the ContentVersion data stream.

Before you set up a file attachment ingestion, plan your workflow by one of these scenarios.

- [Your first time setup](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&release=264.0.0&type=5)
- [You created content data streams before July 10, 2026](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&release=264.0.0&type=5)