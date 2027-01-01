---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 413ce198502324e42aa8f22502724fcb60a6b7108882f2f0bd41a6d051cf6656
title: DefaultGetFrameContractWhereClause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultgetframecontractwhereclause_659127.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetframecontractwhereclause_659127.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d39ef269e0c79afd527f532fdf1fbbc4675628abb96df282d6e016817005110
description: Gets the list of contracts for a specified date range and Account.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultGetFrameContractWhereClause

Gets the list of contracts for a specified date range and Account.

This query is:

```
IsFrameContract__c==true AND today is between StartDate and EndDate AND 
Account is the same as this Opportunity/Quote/Order
```

**Interface**

GetFrameContractQueryWhereClauseInterface

**Sample Code**

See GetFrameContractQueryWhereClauseInterface.

**Related Implementations**

None