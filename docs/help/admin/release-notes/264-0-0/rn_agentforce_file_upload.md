---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bfbf6b4fefbf336bdbbdefa9dd383d1cb557a8815152970144308b7ffd6e31c
title: Give AI Agents More Context with File Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_file_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_file_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e7158f1d785820bd1238eb2d43eea549ecd68ca4e5214423f245c1b8460093d
description: Agentforce Service and Employee agents now support file uploads in production and preview conversations, so you can help your agents resolve more inquiries. When you add file upload support to your agent, your users can share screenshots, receipts, and PDFs by attaching a file in the chat window. Your agent can interpret the image or PDF content and answer questions, and it can add the file to a Salesforce record or use the file as context. File uploads are supported for agents connected to web clients on Enhanced Chat v1, Enhanced Chat v2, and Lightning Experience.
products:
  - Cross Cloud
release: "264"
---
# Give AI Agents More Context with File Uploads

Agentforce Service and Employee agents now support file uploads in production and preview conversations, so you can help your agents resolve more inquiries. When you add file upload support to your agent, your users can share screenshots, receipts, and PDFs by attaching a file in the chat window. Your agent can interpret the image or PDF content and answer questions, and it can add the file to a Salesforce record or use the file as context. File uploads are supported for agents connected to web clients on Enhanced Chat v1, Enhanced Chat v2, and Lightning Experience.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of September 28, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** In an Agentforce agent, create a dedicated subagent for processing files. Add instructions to tell your agent how to handle the files it receives and how to use them in the conversation.

![A File and Image Analysis subagent with file-handling instructions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce_file_upload_instructions.png)

Optionally, in Script view, add the file upload parameter to your agent’s `config` block and specify a mode. For example, by default, your agent process files automatically and saves them to the conversation history. In managed mode, your agent saves uploaded files to the `uploaded_files` variable, and then you use the variable to control how your agent processes and uses the files. You can also use modes to turn off file uploads for your agent.

```
config:
    developer_name: "Support_Agent"
    agent_label: "Customer Support Agent"
    file_upload:
        mode: "managed"
```

Enhanced Chat requires additional permissions and settings.

#### See Also

- [_Salesforce Help_: Set Up File Uploads for an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_configure.htm&language=en_US)
- [_Salesforce Help_: Customize the File Sharing Experience in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_customer_file_types.htm&language=en_US)
- [_Agentforce Developer Guide_: Agent Script Blocks](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#file-upload-sub-block)
- [_Agentforce Developer Guide_: System Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables-system.html#uploaded_files)