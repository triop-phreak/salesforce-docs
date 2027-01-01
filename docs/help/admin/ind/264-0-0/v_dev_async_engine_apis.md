---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042d2edd89615abfd15a14cf41c72b05a9590b88d385e465af4377c91dbcceb0
title: Async Engine APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe29d29835be4f8f9a2bee165c25af70b70b710981535b63eaf4e30f187254d
description: You can use either REST APIs or Apex with the Async Engine APIs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Engine APIs

You can use either REST APIs or Apex with the Async Engine APIs.

- REST APIs: `/services/apexrest/namespace/v1/asyncprocesses/`
- VIP or Apex: `namespace.VOIAsysncProcess`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not grant end users, especially external users or guest users, access to the Async Engine APIs. Use the REST APIs or Apex calls when creating custom APIs within your custom Apex code or VIP. See [Security of the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_security.htm&release=264.0.0&type=5 "This section provides an overview of the security design of the Async Engine and how to create solutions that are secure by design.").

All APIs use either the reference ID provided or the Async Process ID that is returned during the create Async Process. But be careful when using the reference ID if it’s not a unique ID as it may affect more than one Async Process.

The APIs use either the specified reference ID or Async Process ID that is returned when you create an Async Process. Ensure that the reference ID that you use is unique. If it's not unique, your calls can change more than one Async process. Due to this, we recommend using Async Process IDs on APIs. If you don't know the Async Process ID, you can use the Get Async Process Status with verbose set to false to return the ID. Parameters such as node names, query parameters, and map string are case sensitive.

- **[Create Async Processes](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_create_processes.htm&release=264.0.0&type=5)**  
    Create an Async Process and add it to the Async Engine's queue.
- **[Get the Status of Async Processes](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_get_status_processes.htm&release=264.0.0&type=5)**  
    Get the status of Async Engine processes.
- **[Delete Async Processes](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_delete_processes.htm&release=264.0.0&type=5)**  
    Delete old Async processes in your org to free up storage. You can specify either a date range or a list of record IDs when running this API.