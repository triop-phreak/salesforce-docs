---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38036b0b7164b67b92c68141e544fee62921731c8199df845f22be9ade78a0e2
title: Convert Existing SOAP Calls to Asynchronous Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/async_guide_convert_existing.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/async_guide_convert_existing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06b56d4f404c819cfa7ab89b2f37a41178b733e3571a5e7e19d1bc01d1a19aca
products:
  - Marketing Cloud Engagement
---
# Convert Existing SOAP Calls to Asynchronous Processing

Use these examples as models to convert your existing API calls to asynchronous processing.

## C# Synchronous Processing



```csharp
CreateOptions co = new CreateOptions();
CreateResult[] results = integrationFramework.Create(co, subscribers, out requestID, out status);
```

## C# Enabling Asynchronous Processing



```csharp
CreateOptions co = new CreateOptions();
co.RequestType = RequestType.Asynchronous;
co.RequestTypeSpecified = true;
CreateResult[] results = integrationFramework.Create(co, subscribers, out requestID, out status);
```
