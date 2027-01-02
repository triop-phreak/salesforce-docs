---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb1ccc20d36b141ff4d6e34bfa4699c6234cf38dc5fab11b0371dc258e619d29
title: ESM_EvaluateFormula API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-evaluateformula-api-65166.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-evaluateformula-api-65166.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f2f69c15156291afca83d9cba4e998c8394f90da26370823a6cf7606f7bc339
products:
  - Industry Solutions
---

# ESM_EvaluateFormula API

Evaluate an expression.

## URI


```nolang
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

