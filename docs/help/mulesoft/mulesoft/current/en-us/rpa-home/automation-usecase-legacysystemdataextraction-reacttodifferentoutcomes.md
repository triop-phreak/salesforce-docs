---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf2fec1221f065ccb1ff41903ce74c3cc6b81f6c491831589cc90c79f054dd12
title: Reacting to Different Outcomes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/automation-usecase-legacysystemdataextraction-reacttodifferentoutcomes.md
canonical_url: https://docs.mulesoft.com/rpa-home/automation-usecase-legacysystemdataextraction-reacttodifferentoutcomes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 001741d149609bad3de0313927c95fe8db461642f9fb42947db29b58bbc93604
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
---
product: RPA
---

# Reacting to Different Outcomes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In the model of the process, you use an exclusive gateway to determine how to proceed with different
outcomes of the tracking number extraction.

In RPA Builder, you configure the gateway using the `is_ordeid_found` Activity Parameter.

![The condition expression is 'is\_orderid\_found == true'.](/mulesoft/current/en-us/rpa-home/_images/usecase-legacysystem-gateway.png)

## See Also

- [RPA Builder: Connecting Activity Parameters to a Gateway](https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-activity-parameters#connecting-activity-parameters-to-a-gateway)

[Interacting with a Screen of a Legacy Application](https://docs.mulesoft.com/rpa-home/automation-usecase-legacysystemdataextraction-extractfromscreen)
[Returning Values](https://docs.mulesoft.com/rpa-home/automation-usecase-legacysystemdataextraction-returnvalues)
