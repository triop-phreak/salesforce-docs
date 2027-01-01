---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 999b5f3450efb6acb484f7fc47bd31668fd0b608c67cdf0b589631770dd15eaa
title: Set DTMF Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_set_dtmf.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_dtmf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22581769321aeaab791337b907f7c789902dd0b5aa2a7f098dbbb9b944685b71
description: At a high level, DTMF response values control whether the Play Prompt validates the caller’s DTMF input or simply captures it. The Play Prompt compares the caller’s input with the configured Response Value to decide whether to proceed or retry.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set DTMF Values

At a high level, DTMF response values control whether the Play Prompt validates the caller’s DTMF input or simply captures it. The Play Prompt compares the caller’s input with the configured Response Value to decide whether to proceed or retry.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

Here are some examples of the workflow for different types of input.

## Single-Digit Menu

An example of this scenario is , “Press 1 for Billing, Press 2 for Sales”.

- Set the DTMF response values to the supported digits (, 1 and 2).
- If the caller enters a configured value, the continues.
- If the caller enters another value, the prompt repeats until a valid input is entered or the retry limit is reached.
- the Dual-Tone Multi-Frequency output to branch the .

## Multi-Digit Value

An example of this scenario is when the caller provides a ten-digit account number.

- Pass a variable containing the expected value to the DTMF response value.
- The caller’s input is compared against the expected value and if there’s a match the proceeds
- If no match is found, turn on **Require Response Retry** to replay the prompt until the caller enters a valid input or reaches the retry limit.
- The valid input value is accessible via the Dual-Tone Multi-Frequency output.

## Collect Input without Validation

Pass a flow variable with a null or empty value into DTMF Response Value. No comparison is performed, and the system accepts any DTMF input value and passes the value forward via the Dual-Tone Multi-Frequency output.