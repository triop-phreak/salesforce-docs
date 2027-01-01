---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ea712e44a5fbf1c67d78e86f9659723ee2b8a29b36a5df67e96d641f52d291f
title: Seeding to a Full Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_full_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_full_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f962c7d14eecc10c1681ef7d4c0a53e157f7217b20fd10a0e41f296df2bf9c6d
description: Incrementally seed a Full Salesforce Sandbox that already contains data from Salesforce.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Seeding to a Full Sandbox

Incrementally seed a Full Salesforce Sandbox that already contains data from Salesforce.

The Salesforce permission View Setup and Configuration is required for the Seeding application to identify the sandbox type.

1. In the Template Builder tab, click **Seed**. The Run <template name> Template window opens.
2. In the Destination drop-down list, select a Full Sandbox.
3. Select Incremental or Upsert.
4. If you manually changed, deleted, or added data to the sandbox since the last seed, you need to run a reindexing process. In the Advanced tab, select one of the following options:
    
    - Do not rebuild destination indexing
    - Rebuild indexing for template objects
5. Click **Seed**. The seeding process begins and you are transferred to the Recent Seeds tab.
    
    You can follow the process status in the status progress bar until the seeding is completed.

The duration of the indexing step is displayed next to the total amount of time for the seed in the Recent Seeds table and in the Seed Report.