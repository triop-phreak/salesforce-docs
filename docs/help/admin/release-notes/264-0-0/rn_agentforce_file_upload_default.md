---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ae9811bec63b47f4db4dfdf92aa1d1c0b084e1621eb3e4a453163663be801a
title: Agents Now Default to Error Mode for File Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_file_upload_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_file_upload_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e736b398393fcfc4983161fca22883a1ff85474e0270308122790b802e56296
description: Agentforce agents that can receive file uploads from a client now default to error mode, so you have more control over agent file handling. Previously, agents that can receive files defaulted to auto mode, and your agent decided how to handle the file. In error mode, when someone uploads a file, the agent sends a customizable error message. If you want your agent to accept file uploads, you must add the file upload parameter to your agent’s script and specify a mode. If you don't want your agent to accept file uploads but you don't want it to send an error message, you can specify the disabled mode in the file upload parameter of your agent's script. You can also control which clients can accept file uploads.
products:
  - Cross Cloud
release: "264"
---
# Agents Now Default to Error Mode for File Uploads

Agentforce agents that can receive file uploads from a client now default to error mode, so you have more control over agent file handling. Previously, agents that can receive files defaulted to auto mode, and your agent decided how to handle the file. In error mode, when someone uploads a file, the agent sends a customizable error message. If you want your agent to accept file uploads, you must add the file upload parameter to your agent’s script and specify a mode. If you don't want your agent to accept file uploads but you don't want it to send an error message, you can specify the disabled mode in the file upload parameter of your agent's script. You can also control which clients can accept file uploads.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of October 12, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** To set up an Agentforce agent to accept file uploads, create a dedicated subagent for processing files and add instructions to tell your agent how to handle the files it receives and how to use them in the conversation. Then in Script view, add the `file_upload` parameter to your agent’s config block and specify either `auto` or `managed` mode. Otherwise, your agent defaults to `error` mode. Make sure the client for any channels your agent is connected to is configured to accept files.

```
config:
    developer_name: "Support_Agent"
    agent_label: "Customer Support Agent"
    file_upload:
        mode: "auto" | "managed"
```

To customize your agent’s error message for file uploads, in Script view, add the `file_upload` parameter to your agent’s config block and specify `error` mode. Then specify a `message`.

```
config:
    developer_name: "Support_Agent"
    agent_label: "Customer Support Agent"
    file_upload:
        mode: "error"
        message: "Sorry, I can't accept files. Is there something else I can help you with?"
```

#### See Also

- [_Salesforce Help_: Set Up File Uploads for an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_configure.htm&language=en_US)
- [_Salesforce Help_: Turn Off File Uploads for an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_disable.htm&language=en_US)