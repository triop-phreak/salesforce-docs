---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fb79caa4c7b1cbe59d15245e221bcd176b25785e052ecc9667e30f43c062506
title: EnvelopeStatusScheduler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-ind-docgen-api/envelopestatusscheduler/apex-class-ind-docgen-api-envelopestatusscheduler.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-class-ind-docgen-api-envelopestatusscheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03841eeddc8ad08d668742e17d94b75bfde151b0a48998f05dd44ba005eac2a8
products:
  - Salesforce Contracts
---

# EnvelopeStatusScheduler Class

The `ind_docgen_api.EnvelopeStatusScheduler` class schedules Envelope Status updates.

## Namespace

[ind_docgen_api](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-ind-docgen-api.md)

## Example


```apex
ind_docgen_api.EnvelopeStatusScheduler envelopeScheduler = new ind_docgen_api.EnvelopeStatusScheduler();
System.schedule('Update Docusign Envelope Job 1', '0 0 * * * ?', envelopeScheduler);
System.schedule('Update Docusign Envelope Job 2', '0 15 * * * ?', envelopeScheduler);
System.schedule('Update Docusign Envelope Job 3', '0 30 * * * ?', envelopeScheduler);
System.schedule('Update Docusign Envelope Job 4', '0 45 * * * ?', envelopeScheduler);
```

-   **[EnvelopeStatusScheduler Methods](#envelopestatusscheduler-methods)**  


## EnvelopeStatusScheduler Methods

The following are methods for `EnvelopeStatusScheduler`.

-   **[execute(ctx)](#executectx)**  


    Executes the scheduled Apex job for Envelope Status Updates.


### `execute(ctx)`

Executes the scheduled Apex job for Envelope Status Updates.

#### Signature

`public void execute(System.SchedulableContext ctx)`



#### Parameters

**_ctx_**

Type: [System.SchedulableContext](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_system_schedulablecontext.htm)

Contains the job ID.

#### Return Value

Type: void

