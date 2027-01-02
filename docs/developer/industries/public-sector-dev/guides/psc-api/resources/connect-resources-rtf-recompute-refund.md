---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7619f3b1f498eb5b718a68f51044fcd13757b228714380d8344651e16c9f8ab
title: Recompute Regulatory Transaction Fee (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-rtf-recompute-refund.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-rtf-recompute-refund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f5e311761f02d799bc138274de36178474a050b6477e7fdb6cbbfe0766dbc81
products:
  - Public Sector
---

# Recompute Regulatory Transaction Fee (POST)

Recompute, dispute, or cancel Regulatory Transaction Fees (RTFs). Adjustments can be positive or negative. The API creates a new RTF against the original RTF and a corresponding invoice for the adjusted amount. The original RTF is always set as the parent of the new RTF record.

## Resource


```nolang
/connect/rtf/{rtfId}/recompute-refund
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect/rtf/0kxxx00000008DhAAI/recompute-refund
```

## Available Version

66.0

## Requires Chatter

No

## HTTP Methods

POST

## Functional logic

The API handles two types of adjustments:

-   **Positive adjustments** occur when the `adjustmentAmount` is positive. The system creates a new RTF and a new invoice for the additional fee.
-   **Negative adjustments** occur when the `adjustmentAmount` is negative. The system creates a new negative RTF and invoice, automatically generates a credit memo against the original invoice, adjusts payments, and processes the refund.

## Request Body for POST

The request body specifies the adjustment amount and the due date for the new records.

[Regulatory Transaction Fee Recompute Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-rtf-recompute-refund-input.md)

## Response Body for POST

[Regulatory Transaction Fee Recompute Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-rtf-recompute-refund-output.md)

