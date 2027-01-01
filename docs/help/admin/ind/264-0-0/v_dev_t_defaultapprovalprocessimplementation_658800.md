---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc64ad9084d527ac73b23310d167e66650fd958a5a5645a5b172376b3d4f1a70
title: DefaultApprovalProcessImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultapprovalprocessimplementation_658800.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultapprovalprocessimplementation_658800.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 041e009614a3996aeddf0a1aac9dba8427a7c4162ea5873e5e933aa9a2efb498
description: Submits one or more discount records for approval through Salesforce's approval process. If a record’s submission to the approval process fails, the record is auto-approved, which sets the ApprovalStatus to Approved. If the approval is successful, the ApprovalStatus is set to Pending.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultApprovalProcessImplementation

Submits one or more discount records for approval through Salesforce's approval process. If a record’s submission to the approval process fails, the record is auto-approved, which sets the ApprovalStatus to Approved. If the approval is successful, the ApprovalStatus is set to Pending.

**Interface**

ApprovalProcessInterfaceApprovalProcessInterface

**Sample Code**

```
global class CustomApprovalProcessImplementation implements VlocityOpenInterface {
   global Boolean invokeMethod(String methodName,
         Map<String, Object> input,
         Map<String, Object> output,
         Map<String, Object> options) {
      try {
         if (methodName == 'executeApprovalProcess') {
            executeApprovalProcess(input, output, options);
            return true;
         }
         return true;
      } catch (Exception ex) {
         System.debug(LoggingLevel.ERROR, ex);
         System.debug(LoggingLevel.ERROR, ex.getStackTraceString());
         output.put('errors', true);
         output.put('errorResult', ex.getMessage());
         return false;
      }
   }
   public void executeApprovalProcess( Map<String, Object> input,
         Map<String, Object> output,
         Map<String, Object> options) {
      Set<Id> objectIds = (Set<Id>)input.get('objectIds');
      String processName = (String)input.get('processName');
      String processType = (String)input.get('processType');
      for (Id objectId : objectIds) {
         Approval.ProcessSubmitRequest req = new Approval.ProcessSubmitRequest();
         req.setObjectId(objectId);
         if (String.isNotBlank(processName))
            req.setProcessDefinitionNameOrId(processName);
         if (Test.isRunningTest())
            req.setSkipEntryCriteria(true);
         Approval.ProcessResult procResult = null;
         try {
            procResult = Approval.process(req);
            result.put(String.valueOf(objectId), procResult.getInstanceStatus());
         } catch (Exception ex) {
            Logger.debug(ex.getMessage());
            Logger.debug(ex.getStackTraceString());
         }
      }
   }
}
```

**Related Implementations**

None