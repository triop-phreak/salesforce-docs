---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adb2bf7eb63f3c6918ada5137cba876d1f03e717a1e109e163c43a9e87952378
title: How Does Apex Work?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/intro/apex-intro-how-does-apex-work.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-how-does-apex-work.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f1511a1584c7a59a2f893551f6495f2c7e861f7c150588a7d75efb30052e42a
products:
  - Salesforce Platform
---

# How Does Apex Work?

All Apex runs entirely on-demand on the Lightning Platform. Developers write and save Apex code to the platform, and end users trigger the execution of the Apex code via the user interface.

![Apex is compiled, run, and stored entirely on the Lightning Platform](https://developer.salesforce.com/media/apex-dev/apex_architecture.png)

Apex is compiled, stored, and run entirely on the Lightning Platform.

When a developer writes and saves Apex code to the platform, the platform application server first compiles the code into an abstract set of instructions that can be understood by the Apex runtime interpreter, and then saves those instructions as metadata.

When an end user triggers the execution of Apex, perhaps by clicking a button or accessing a Visualforce page, the platform application server retrieves the compiled instructions from the metadata and sends them through the runtime interpreter before returning the result. The end user observes no differences in execution time from standard platform requests.
