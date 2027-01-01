---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c371eacd927cd6421f52caf46a0514cc0c0e0719d777b5f31e26d341f9020f9a
title: ProcessContext
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_processcontext.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_processcontext.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00788e9709458d9a679ebefc4ba440219c13b8b56277152ea974cd3ea35df410
description: Declare process variables by using the ProcessContext element.
products:
  - Consumer Goods
release: "264"
---
# ProcessContext

Declare process variables by using the ProcessContext element.

The table lists the nodes in a ProcessContext element.

  
| Node or Child Node | Required | Description |
| --- | --- | --- |
| ProcessContext | No | ProcessContext node. |
| ProcessContext.Declarations | No | Declare global process variables used during the process or by the UI for data binding. |
| ProcessContext.Declarations.Declaration | No | Declaration node. |
| ProcessContext.Parameters | No | Parameters node. |
| ProcessContext.Parameters.Input | No | Define the parameters passed to the process. |

## Structure of a ProcessContext:

```markup
<ProcessContext>
    <Declarations>
        <Declaration name="MyVariable" type="MyObjectClass" />
    </Declarations>
    <Parameters>
        <Input name="CustomerPKey" type="DomPKey" />
    </Parameters>
</ProcessContext>
```