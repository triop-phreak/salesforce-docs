---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f000e91031cc4d9842aef02248d5047fa48613c0ca74979b3cb8e1e4e879eb84
title: Data Model of the Async Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76cd20571d3da7c517d3411330549afb9147894bdf695f7d7c45fa935a6fbbfc
description: The architecture of the Async Engine is a solution that uses Apex Queueable jobs to call custom processes (VIP or Apex) and platform events to orchestrate or coordinate the execution of these processes or jobs. To use the engine, understanding the design of the engine is not required.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Data Model of the Async Engine

The architecture of the Async Engine is a solution that uses Apex Queueable jobs to call custom processes (VIP or Apex) and platform events to orchestrate or coordinate the execution of these processes or jobs. To use the engine, understanding the design of the engine is not required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note It is important to also understand the [Async Engine Architecture](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_architecture.htm&release=264.0.0&type=5 "The Async Engine calls custom processes called async processes, which contain all the details to execute an API request. The Async Engine has important parameters, such as itemsToProcessList and additionalData.") to develop effective solutions.

The Async engine creates the following data model along with the required Apex that you can call:

![Async Engine Data Model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine___datamodel.png)