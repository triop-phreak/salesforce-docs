---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3036571ae9655c958a213688880f2d49e1eca577012e2d9e03fb05a5c7ad4b1f
title: DefaultContractRenewalQuery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultcontractrenewalquery_658960.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcontractrenewalquery_658960.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70034f65963c92ef6c9bbbe4cf55c027993a22a3cd6298712b3d72adf6dd9fdc
description: Gets a list of contracts ready for renewal.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultContractRenewalQuery

Gets a list of contracts ready for renewal.

This query is:

```
IsAutoRenew__c = false AND RenewalStartDate__c < today AND RenewalStartDate__c > Last BatchJobRunDate
```

**Interface**

RenewContractBatchJobQueryInterfaceRenewContractBatchJobQueryInterface

**Sample Code**

See RenewContractBatchJobQueryInterfaceRenewContractBatchJobQueryInterface.

**Related Implementations**

None