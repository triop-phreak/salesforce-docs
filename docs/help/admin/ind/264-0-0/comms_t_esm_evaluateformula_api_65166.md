---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35d6c0be6953fbd1e292cfd7af925ceef2fffae854292e628a16e83f919620c7
title: ESM_EvaluateFormula API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_evaluateformula_api_65166.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_evaluateformula_api_65166.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eef849b6687d8f0208644bfd2e24106a8b95abf95b2527be29638712dc1038e
description: Evaluate an expression.
products:
  - Communications
release: "264"
---
# ESM\_EvaluateFormula API

Evaluate an expression.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_EvaluateFormula/
```

## HTTP Method

POST

## Request

```
{
 “Expression”: “‘Surat’ INCLUDES ‘Surat’”
}
```

## Response

```
{}
```