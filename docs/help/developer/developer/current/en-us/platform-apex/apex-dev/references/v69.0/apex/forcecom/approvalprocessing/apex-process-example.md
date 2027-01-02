---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 738f2cce4287f7e6ea44fde0ec1150efe02fe488239663f5911257c282bba64d
title: Apex Approval Processing Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/approvalprocessing/apex-process-example.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbeb28486525550679c53c6b673adba82176beee986a491c842117bd3ebf276e
products:
  - Salesforce Platform
---

# Apex Approval Processing Example

The following sample code initially submits a record for approval, then approves the request. This example assumes that a pre-existing approval process on Account exists and is valid for the Account record created.



```apex
public with sharing class TestApproval {
    void submitAndProcessApprovalRequest() {
        // Insert an account
        Account a = new Account(Name='Test',annualRevenue=100.0);
        insert as user a;

        User user1 = [SELECT Id FROM User WHERE Alias='SomeStandardUser' WITH USER_MODE];

        // Create an approval request for the account
        Approval.ProcessSubmitRequest req1 =
            new Approval.ProcessSubmitRequest();
        req1.setComments('Submitting request for approval.');
        req1.setObjectId(a.id);

        // Submit on behalf of a specific submitter
        req1.setSubmitterId(user1.Id);

        // Submit the record to the existing process named PTO_Request_Process
        req1.setProcessDefinitionNameOrId('PTO_Request_Process');

        // Skip the criteria evaluation for the specified process
        req1.setSkipEntryCriteria(true);

        // Submit the approval request for the account
        Approval.ProcessResult result = Approval.process(req1);

        // Verify the result
        Assert.isTrue(result.isSuccess());

        Assert.areEqual(
            'Pending', result.getInstanceStatus(),
            'Instance Status'+result.getInstanceStatus());

        // Approve the submitted request
        // First, get the ID of the newly created item
        List<Id> newWorkItemIds = result.getNewWorkitemIds();

        // Instantiate the new ProcessWorkitemRequest object and populate it
        Approval.ProcessWorkitemRequest req2 =
            new Approval.ProcessWorkitemRequest();
        req2.setComments('Approving request.');
        req2.setAction('Approve');
        req2.setNextApproverIds(new Id[] {UserInfo.getUserId()});

        // Use the ID from the newly created item to specify the item to be worked
        req2.setWorkitemId(newWorkItemIds.get(0));

        // Submit the request for approval
        Approval.ProcessResult result2 =  Approval.process(req2);

        // Verify the results
        Assert.isTrue(result2.isSuccess(), 'Result Status:'+result2.isSuccess());

        Assert.areEqual(
            'Approved', result2.getInstanceStatus(),
            'Instance Status'+result2.getInstanceStatus());
    }
}

```
