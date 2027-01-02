---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3537a7e346c5ac176031727c1805422384a0b16e6b05854e314186130a242685
title: Approval Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/approvalprocessing/apex-process.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc343ce863a7f8b9c1a5c1cc91f46858a065e91aa61f05d4aa578571148fa7bf
products:
  - Salesforce Platform
---

# Approval Processing

An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including from whom to request approval and what to do at each point of the process.

- Use the Apex process classes to create approval requests and process the results of those requests:

  - [ProcessRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ProcessRequest.htm)
  - [ProcessResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ProcessResult.htm)
  - [ProcessSubmitRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ProcessSubmitRequest.htm)
  - [ProcessWorkItemRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ProcessWorkitemRequest.htm)

- Use the `Approval.process` method to submit an approval request and approve or reject existing approval requests. For more information, see [Approval Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_approval.htm).

**note:** The `process` method counts against the DML limits for your organization. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).

For more information about approval processes, see “Set Up an Approval Process” in the Salesforce online help.

- **[Apex Approval Processing Example](https://developer.salesforce.com/docs/platform/apex-dev/references/approvalprocessing/apex-process-example.md)**
