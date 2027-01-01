---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27684d6426bc3b7bceba8ebae190c7bfc9d8f52161198d4a00183a1b720575d4
title: doLoad Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_doload_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_doload_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f2231fae9d91e0c528cb08d9ad6355f702a09a225c7639a5a1fd1d7e59538d4
description: Executes code automatically as soon as the Life Sciences email loads.
products:
  - Life Sciences
release: "264"
---
# doLoad Function

Executes code automatically as soon as the Life Sciences email loads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

`doLoad()`

## Usage

Include any code that you want to execute automatically when the template loads inside of this method.

## Example

```
function doLoad() {
     EmailTemplate.fetchWithParams(
     'SELECT Id, Name FROM Account WHERE Id = \'{{recipient.id}}\'',
     {'batchSize' : 20},
     'getAccountRecordsCallback'
     )
}
```