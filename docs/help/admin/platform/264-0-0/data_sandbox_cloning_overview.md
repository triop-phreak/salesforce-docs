---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd20d504f84543f7633abfc863f6b01552eed1c3dd1a2ba58c05062deb4986e9
title: Sandbox Cloning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_cloning_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_cloning_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf4a9e1747cc21c4a47b27697eac01fda82d7eca20103ccd803a644798cb0a6
description: You can create a sandbox by cloning an existing sandbox rather than using your production org as your source. Save time by customizing a sandbox with a set of data and metadata and then replicating it. Sandbox cloning simplifies having multiple concurrent streams of work in your application life cycle. You can set up a sandbox for each type of work, such as development, testing, and staging. Your colleagues can easily clone individual sandboxes instead of sharing one sandbox and avoid stepping on each other’s toes.
products:
  - Salesforce Platform
release: "264"
---
# Sandbox Cloning

You can create a sandbox by cloning an existing sandbox rather than using your production org as your source. Save time by customizing a sandbox with a set of data and metadata and then replicating it. Sandbox cloning simplifies having multiple concurrent streams of work in your application life cycle. You can set up a sandbox for each type of work, such as development, testing, and staging. Your colleagues can easily clone individual sandboxes instead of sharing one sandbox and avoid stepping on each other’s toes.

- **[Clone a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_clone.htm&release=264.0.0&type=5)**  
    When you clone a sandbox, its data and metadata are copied to the new sandbox. If included in the source sandbox, entity history and Chatter are copied for only Full sandboxes. A cloned sandbox uses the same license type as its source org. For example, to clone a Full sandbox you must have a Full sandbox license available.
- **[Refresh a Cloned Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh_clone.htm&release=264.0.0&type=5)**  
    Refreshing a cloned sandbox updates the sandbox’s metadata and data from its source org. The org ID of the sandbox changes each time it’s refreshed.