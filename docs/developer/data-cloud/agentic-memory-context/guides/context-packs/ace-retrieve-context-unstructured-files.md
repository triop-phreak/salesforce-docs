---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 952d691dfe592ed2b76b5444a98689ff4f35cb814761d41b97354f1898c801c7
title: Retrieve Context from Unstructured Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/context-packs/ace-retrieve-context-unstructured-files.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-retrieve-context-unstructured-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3672c8d883d70773d0631393331165ee49e4a2bc3cb031b50401b39fb6f9fd11
products:
  - Data 360
---
# Retrieve Context from Unstructured Files

Let your agents answer questions from documents such as PDFs, Google Docs, and web pages. Bring the files into Data 360 through any unstructured connector, index them, and describe the content that the agent needs in a context pack.

| User Permissions Needed                      |                                     |
| -------------------------------------------- | ----------------------------------- |
| To retrieve context from unstructured files: | Data Cloud Architect permission set |

## Before You Begin

- Store the files that your agent needs in a source that has a Data 360 unstructured connector, such as Confluence, Google Drive, Jira, Microsoft OneNote, Microsoft SharePoint, or an SFTP server. To find the unstructured connectors, see [Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html).
- Set up Salesforce Catalog, and configure Metadata Knowledge Graph and Semantic Enrichments.

## Retrieve Context from Your Files

1. In Data 360 Setup, under **External Integrations**, select **Other Connectors**, and then click **New**. Search for `unstructured`, select the connector for the source that stores your files, and set up the connection. For example, see [Set Up a Google Drive Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googledrive-unstructured-connection.html).
2. Create an unstructured data lake object (UDLO) that uses the connection. Data 360 creates the mappings and the unstructured data model object (UDMO) for the files.
3. Create a search index on the UDMO.
4. After the search index is ready, create a context pack. In a data need, describe the content that the agent needs in plain language. For example, include the file name. See [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md).
5. Associate the context pack with the agent. See [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.md).

When the agent requests the context pack, Agent Memory returns the content that matches the data need.



## See Also

- [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md)
- [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md)
- [_Salesforce Developer_: Data 360 Connectors and Integrations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html)
