---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc292819e4abe3f17fba626c8acb8a9e9614c30ed0ce25928bf6b12c9277d5f5
title: convertAnsiDateTime2AnsiDate(string)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_convertansidatetimeansidate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convertansidatetimeansidate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 356383be3e49d86358215dfb8b8a33b0557aa2f4f60c9edcca64ba89716723b9
description: Converts an input parameter (string) containing date and time in ANSI format to date in ANSI format by removing the time component from the input.
products:
  - Consumer Goods
release: "264"
---
# convertAnsiDateTime2AnsiDate(string)

Converts an input parameter (string) containing date and time in ANSI format to date in ANSI format by removing the time component from the input.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

String: Date and time in ANSI format. The table lists some valid ANSI formats for date and time.

- yyyy-mm-dd hh:mm:ss (for example, 2020-04-04 00:00:00)
- yyyy-mm-ddThh:mm:ss ("T" is used as a separator between date and time. For example, 2020-04-04T00:00:00)

## Returns

String: Date in ANSI format.

## Sample Usage

Utils.convertAnsiDateTime2AnsiDate(sampleANSIdatetime)

## Example Results of convertAnsiDateTime2AnsiDate(string)

 
| string | Result |
| --- | --- |
| 2020-07-11T12:34:56 | 2020-07-11 |
| 2020-07-11 12:34:56 | 2020-07-11 |
| 2020-12-11 00:00:00 | 2020-12-11 |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important If the input parameter for the convertAnsiDateTime2AnsiDate(string) function isn’t a string or is in a format other than ANSI, no default result is returned. Instead, a Framework error is logged.