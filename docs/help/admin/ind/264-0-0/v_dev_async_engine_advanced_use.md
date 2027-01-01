---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fc3af14a3e365bf4d75946c3a88e4617e90a0b20f0b6ab8a25243ec6bb64840
title: Advanced Use of the Async Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_advanced_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_advanced_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84d3e284adb32580de8c09bc974ddc6afacd5b620d68d535c53c54cc731f1452
description: The Async Engine is a general-purpose engine that can execute any code or process that is provided. It also allows customization in several places to allow you to create a Turin Complete solution.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Advanced Use of the Async Engine

The Async Engine is a general-purpose engine that can execute any code or process that is provided. It also allows customization in several places to allow you to create a Turin Complete solution.

There are two places that help you design better solutions:

- Design each Async Process as an independent process - Think of it as if each Async Process is a static method that can be called to perform an operation. Like a procedure that doesn’t return any value but will perform some task and/or alter data. And any Custom Process (normally the FinishProcess) could be used to make a decision on what to do next (see diagrams below).
- Use the itemsToProcessList and/or the additionalData to define which process/code to execute - The itemsToProcessList will be split and each ExecuteProcess will receive only the items that it needs to process. So these items could have encoded on them which sub-process to execute (if the payload in the itemsToProcessSubsetList has a “Type A” then call Function A, if it’s “Type B” then call Function B). Or you can use the additionalData to have some information about which process to execute (e.g. if the step number/index is 2 then call function B otherwise call function A). And remember that the additionalData can be passed from one Step or Async Process to another and it can be altered (values added, modified or removed - it’s a baton that is passed to the next thing).

![Async Engine](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine___advanced_use_of_async_engine.png)