---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3dd3e3f916fc555e7a1e08856faafe1778ea9de659270e630e6daa9d889d997
title: Data Cloud One in Sandbox Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc92b27e957161e00d8284d4348a4ede969da1f0c7b46b24692f1af4bed61f7f
description: Test and validate Data Cloud One configurations in isolated sandbox environments before deploying to production. A Data Cloud One sandbox cluster connects a Data Cloud home org sandbox to one or more companion org sandboxes to mirror your production architecture.
products:
  - Data 360
release: "264"
---
# Data Cloud One in Sandbox Environments

Test and validate Data Cloud One configurations in isolated sandbox environments before deploying to production. A Data Cloud One sandbox cluster connects a Data Cloud home org sandbox to one or more companion org sandboxes to mirror your production architecture.

Sandbox home orgs connect exclusively to sandbox companion orgs, you can't connect a production org to a sandbox org. Refreshing a sandbox assigns a new Salesforce Org ID, which disconnects existing Data Cloud One companion connections.

- **[Data Cloud One Companion Connections and Sandbox Refreshes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandbox_refreshes.htm&release=264.0.0&type=5)**  
    When you refresh a sandbox org, Salesforce deletes the existing sandbox and creates a new sandbox with a new org ID. This process breaks any existing Data Cloud One companion connections. Restoring your multi-org development environment depends on whether you refresh home and companion sandboxes together or independently.
- **[Hydrate a Data Cloud One Companion Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_hydratable_sandbox.htm&release=264.0.0&type=5)**  
    Hydrate an eligible Data Cloud One companion sandbox while establishing a companion connection from the home org sandbox to retain Data 360 metadata copied from the production companion org.
- **[Considerations for Data Cloud One in a Sandbox Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandboxes.htm&release=264.0.0&type=5)**  
    Avoid common mistakes by reviewing these considerations before setting up a Data Cloud One cluster. You can’t use Data Cloud One to connect a sandbox org to a production org.