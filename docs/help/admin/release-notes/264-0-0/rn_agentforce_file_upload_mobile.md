---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65144a7eb9b286b986a49d836496f0bff90cbe39693016dba5007ae88632ff0b
title: Send a File to an Agentforce Agent from the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_file_upload_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_file_upload_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0be2812d5d1eeaaafdd09a84f5d70cd53f5780d3e4e99aec3c9e51e471056f6
description: Now your mobile users can snap a photo and ask an Agentforce agent about it from the same device they’re chatting on. When an agent connected to the Salesforce mobile app is configured to accept file uploads, users can attach an image or PDF. The agent interprets the content, and it can add the file to a Salesforce record or just use the file as context. Your mobile users get the same file upload experience that they get on other channels.
products:
  - Cross Cloud
release: "264"
---
# Send a File to an Agentforce Agent from the Salesforce Mobile App

Now your mobile users can snap a photo and ask an Agentforce agent about it from the same device they’re chatting on. When an agent connected to the Salesforce mobile app is configured to accept file uploads, users can attach an image or PDF. The agent interprets the content, and it can add the file to a Salesforce record or just use the file as context. Your mobile users get the same file upload experience that they get on other channels.

**Where:** This change applies to the Salesforce mobile app for Android and iOS in orgs with Agentforce. Agentforce is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of December 7, 2026.

**How:** To set up an Agentforce agent to accept file uploads, create a dedicated subagent for processing files and add instructions to tell your agent how to handle the files it receives and how to use them in the conversation. Then in Script view, add the `file_upload` parameter to your agent’s `config` block and specify either `auto` or `managed` mode.

```
config:
    developer_name: "Support_Agent"
    agent_label: "Employee Support Agent"
    file_upload:
        mode: "auto" | "managed"
```

After you set up your agent to accept file uploads, the file upload icon is available in agent conversations in the Salesforce mobile app.

#### See Also

- [_Salesforce Help_: Set Up File Uploads for an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_configure.htm&language=en_US)
- [_Salesforce Help_: Connect an Agent to Lighting Experience and Mobile](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_lex.htm&language=en_US)