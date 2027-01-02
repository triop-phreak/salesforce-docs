---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bee1c6037411b16056907f2b254d940386ddff872a1a53ecb483481b111ca8a
title: Reproducible Builds
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/reproducible-builds.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/reproducible-builds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 970e1d9d1bcafdd90e0cc84b48ea00fc621b8f230418b3cd0592302961c841be
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# Reproducible Builds

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Being able to build a particular version of your Mule project at any time facilitates maintenance,
because the versions of your projects in production are not always the latest ones.

To help achieve this goal:

- Use source control for all your Mule projects and apply branching, merging, and tagging to them.  
  Do not check in Eclipse-specific files.  
  See [Git Source Control](https://git-scm.com/book/en/v2) documentation for details.

- Manage dependencies strictly by using Apache Maven and an in-house repository manager, such as
  Nexus.  
  See [Maven Support in Mule](https://docs.mulesoft.com/mule-runtime/4.6/using-maven-with-mule) documentation for guidelines.
