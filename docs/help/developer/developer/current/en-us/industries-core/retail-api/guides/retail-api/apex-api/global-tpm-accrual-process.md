---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86eca40d51bdfc339037bf743a856f1e33056be89afb857e2d364d2cbb7efd49
title: ScheduleTPMAccrualProcessChain Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/global-tpm-accrual-process.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/global-tpm-accrual-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b656297b6af20ab43cd2f8d2a1d84df578dce6ff28c911ce43b3e40893943806
products:
  - Consumer Goods
---

# ScheduleTPMAccrualProcessChain Class

This Apex class initiates TPM Accrual Process orchestrator after ensuring the accrual export configuration is successfully updated.

## Namespace

`cgcloud`

## Constructors

The following are the two constructors for `ScheduleTPMAccrualProcessChain`.

-   **ScheduleTPMAccrualProcessChain(Date referencedate, List\<String\> salesorgs, String ingestionmode)**
-   **ScheduleTPMAccrualProcessChain()**

## ScheduleTPMAccrualProcessChain(Date referencedate, List\<String> salesorgs, String ingestionmode)

Schedules the accrual process chain at a specific reference date, based on the list of provided sales organizations, and with a specific mode of operation.

**API Version:** 65.0 and later

**Signature**


```nolang
global ScheduleTPMAccrualProcessChain(Date referencedate, List<String> salesorgs, String ingestionmode)
```

**Signature Parameters**

-   `referencedate`: Enter the reference date in date format.
-   `salesorgs`: Enter the list of sales org names.
-   `ingestionmode`: Enter the type of ingestion mode. The supported values are `initial`, `partial`, and `full`.

## ScheduleTPMAccrualProcessChain()

Schedules the Accrual Process Chain at the current date, based on all sales organizations with accruals enabled, and with mode of operation `initial`.

**API Version:** 65.0 and later

**Signature**


```nolang
global ScheduleTPMAccrualProcessChain()
```

## Methods

The following method is available for `ScheduleTPMAccrualProcessChain`.

-   **global void execute(SchedulableContext context)**

## SchedulableContext context

This method executes the scheduled Apex job.

**API Version:** 65.0 and later

**Signature**


```nolang
global void execute(SchedulableContext context)
```

**Signature Parameters**

-   `context`: Enter the Apex job ID that needs to be executed.

-   **[Best Practices: Claim Processing Through Apex Batch](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-best-practices-accruals-claims.md)**  


    Claim processes in Consumer Goods Cloud Trade Promotion Management (TPM) is done through user interface.


