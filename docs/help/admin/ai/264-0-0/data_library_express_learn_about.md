---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9764c76733976e4df96dbbaa850b48d2c85ab1712b34b8a420ae511e2b4f7e6a
title: What Are Express Libraries? (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_express_learn_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9666a0bb3c89f294503857ec90f522e7f34ac69e098498d1d9895381344b81ed
description: Data Library Express enhances the accuracy of Agentforce agents by connecting them to your text-based information. Express libraries don't consume Data 360 credits, and Agentforce creates them in seconds. Add multiple express libraries to an agent, and then customize the agent's instructions for each library's task.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# What Are Express Libraries? (Beta)

Data Library Express enhances the accuracy of Agentforce agents by connecting them to your text-based information. Express libraries don't consume Data 360 credits, and Agentforce creates them in seconds. Add multiple express libraries to an agent, and then customize the agent's instructions for each library's task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Data Library Express is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Use an express library for a fast solution that grounds your agent with text-based information in English, or when your agent needs multiple libraries. Use a [data library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&release=264.0.0&type=5 "Agentforce Data Libraries enhance the accuracy of AI features like Agentforce Agents by connecting them to your trusted data sources. Data libraries use unstructured or semi-structured data so that they can take large sets of information that exist on the web, in documents, or as large text inputs in fields, and turn that into more useful, searchable information.") for larger or more complex content. Compare the two options to choose the right library for your agent.

 
| Data Library Express | Agentforce Data Library |
| --- | --- |
| Doesn't consume Data 360 credits. | Consumes Data 360 credits. |
| Supports multiple express libraries per agent. Each express library has its own retriever action. | Supports one data library per agent. |
| Supports up to 1,000 files and 100 MB per express library. | Supports larger libraries. |
| Indexes only English text and skips images and graphics. | Interprets information in text, images, complex tables, and graphics. |

## Supported Files and Limits

Each express library supports up to 1,000 files and a total size of 100 MB. Express libraries support English-only text in these file types:

- TXT
- Markdown
- PDF
- HTML

Express libraries don't support images or graphics. If you upload a file that contains graphics or images, the express library skips them when it creates the index.

## How Express Libraries Work

When you upload files to create an express library, Agentforce stores the files in Data 360 and uses its own indexing tool to create a search index. Agentforce then creates a [retriever action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&release=264.0.0&type=5 "Give your agents flexible, targeted access to the right data at the right time. Retriever actions let agents tap into multiple data libraries within a single workflow. Attach multiple actions to each subagent and customize them with your own instructions to fine-tune data usage."), which connects to the index and fetches relevant information at run time. You don't build or configure this retriever yourself, unlike the custom retrievers that you create in Data 360.

Agentforce adds a local copy of the retriever action to your agent and a general version to the asset library. Changes you make to the local copy of your retriever action don't affect the asset library version. Changes you make in the asset library aren't synced to copies already added to an agent.

## How Express Libraries Consume Data 360 Credits and File Storage

Creating an express library **doesn't** use Data 360 Credits, because express libraries use their own indexing tool. Creating a data library **does** consume Data 360 credits, because data libraries use Data 360 indexing.

With express libraries, source files and indexes are stored in Data 360 and count toward your storage allocation. You incur storage costs only if you exceed your allocation.