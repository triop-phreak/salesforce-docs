---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b07a66fa61d76e089a1be0e1bfe25d7b38f12afca5d2c81210d0c9f0858fada4
title: Session Based Variables
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-session-based-variables.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-session-based-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fcf8ec3d54c9cc3f4287fef3f857c6ba42aca3c75d4edb72dccda52682a7611e
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Session Based Variables

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Session Based Variables to share variables accross all workflows that run inside the same
session.

You can define session variables of the following types:

- Alphanumeric

- Integer

- Floating-point

- Boolean

- Array

- User account

- Web Session ID.

Use the Set Variable and the Set Array Variable action steps to overwrite the initial variable
values with new values at a later point in the Workflow.

You can include only one instance of Session Based Variables in a Workflow and it must be in the
Workflow Initialization section.

## Properties

See [Common Properties](https://docs.mulesoft.com/rpa-builder/6.6/common-properties).

## Inbound Variables

This action step has no inbound variables.

## Outbound Variables

All Session Based Variables are outbound variables. Variables are specified in the format _Workflow
Based Variables.<variableName>_.

Session Based Variables show in Variable Mappings only for action steps that support that type of
variable.

## Wizard

To create new variables:

1.  Click **Add new parameter**.

2.  Select the type of variable to create.

3.  Specify the variable’s name, description, and value.

4.  Click **OK**

To delete variables, click the **Delete Variable** (![2%](/mulesoft/current/en-us/rpa-builder/6.6/_images/delete-icon.png)) button.

## See Also

- [Workflow Based Variables](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-workflow-based-variables)

- [Set Variable](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-set-variable)

- [Set Array Variable](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-set-array-variable)
