---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43ec2a451c5234448ac2c3fb0833ec8a8d11f0371e00f064c53320a2e1e67de3
title: DefaultCPQSubmitFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultcpqsubmitflowimplementation_658984.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcpqsubmitflowimplementation_658984.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 811aa2e0fe5dbff02c2259784a3f2f692e25fada2eea31b511431691dc82d49c
description: DefaultCPQSubmitFlowImplementation is nonoperative. It does not invoke the CPQ Flow. It provides a code example.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultCPQSubmitFlowImplementation

DefaultCPQSubmitFlowImplementation is nonoperative. It does not invoke the CPQ Flow. It provides a code example.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, cpqSubmit

input

Required

Type: Map<String,Object>

All input maps must contain the objectID, an ID that is the header sObject ID—Opportunity, Order, or Quote ID.

output

Required

Type: Map<String,Object>

The output map must contain the objectCopier, which contains the created sObject ID with the ObjectCopier.

options

Type: Map<String,Object>

Null

**Sample Code**

```
global with sharing class DefaultCPQSubmitFlowImplementation implements VlocityOpenInterface {
   global Boolean invokeMethod(String methodName,
      Map<String,Object> input,
      Map<String,Object> output,
      Map<String,Object> options) {
      if (methodName.equals('cpqSubmit')) {
         return true;
      }
      return false;
   }
}
```

**Related Implementations**

CPQSubmitFlowImplementationCPQSubmitFlowImplementation