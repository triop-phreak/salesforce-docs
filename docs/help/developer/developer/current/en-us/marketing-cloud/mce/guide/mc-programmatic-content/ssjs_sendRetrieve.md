---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93cc0e1598711d3570ddfcc594b9d69c5b5bd40e8c15016f1bca89fb8f07e352
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 409034e9bf80e58a7872c75981620bcca8f771ef953e2b72cb8292d330624c86
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves a send based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                      |
| ------- | ------ | ------------ | -------------------------------- |
| **1**   | string | **Required** | Criteria used to search for send |

## Examples

This sample code retrieves a send based on the specified filter criteria:

```
var sends = Send.Retrieve({Property:"ID",SimpleOperator:"equals",Value:12345});
```

This code sample uses a more complex filter to retrieve a send:

```
<script language="JavaScript" runat="Server"> Platform.Load("core", "1");
    var emailIDFilter = { Property : "Email.ID", SimpleOperator : "equals", Value : 71 }; var esdFilter = { Property : "EmailSendDefinition.CustomerKey", SimpleOperator : "equals", Value : "test_esd" };
    var complexFilter = {LeftOperand : emailIDFilter, LogicalOperator : "AND", RightOperand : esdFilter };
    Write(Stringify(Send.Retrieve(complexFilter)));
</script>
```
