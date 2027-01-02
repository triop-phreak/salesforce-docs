---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c4fc1e18e7e000ca899d72663f911ec0593d72681da4c8198de675ac2bdf21b
title: Variable
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-variable.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-variable
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d12116e3a1c6dc5a5ba25cdd6e732cae2c9740a3ea861f47187565d3c34f9eb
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

# Variable

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Action Step_ makes it possible to set up a simple string variable. This variable can also be
made available globally for the entire _Workflow_ under Properties and "Make Variable available in
all Transactions". Other variables can be used as Inbound Variables and therefore made global.

## Properties

**Variable Value** Defines the variable value which can be mapped onto another variable.

**Make Variable available in all Transactions** Makes the variable available for the entire
_Workflow_ in all transactions. Variables are normally only available within their transaction.

## Inbound Variables

**Suffix** can be used if the _Variable_ is located within the _Control Block’s_ _File Controlled
Loop_**.** A suffix is then added to the name of the _Variable_ during every loop_._ Each suffix is
a column entry in the file that was imported in the _File Controlled Loop_.

**Variable Value** Defines the variable value which can be mapped onto another variable.

## Outbound Variables

**Value** Returns the current value of the _Variable._
