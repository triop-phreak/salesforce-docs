---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec7b9e12de069811624be5c7acdc52ac7c5837af4efaf84b5c02d7bb3c6871ef
title: Set Up Email Notification for Large Quote Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_email_notification_for_large_quote_creation_378623.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_email_notification_for_large_quote_creation_378623.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 982591b498cc5554689185a449ad873bf171dbb87577ae9e7532e81435a51598
description: To receive an email notification when CLM finishes creating your large quotes, you can create a trigger.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Email Notification for Large Quote Creation

To receive an email notification when CLM finishes creating your large quotes, you can create a trigger.

## Example

See the sample code. You must update the namespace and emails for your business environment.

```
trigger VlocityContractServiceLogTrigger on VlocityContractServiceLog__c (after update) {
    List<Id> contractIds = new List<Id>();

    for (VlocityContractServiceLog__c record : (List<VlocityContractServiceLog__c>)Trigger.new) {
        if (record.Status__c != 'Started' AND record.Status__c != 'Accepted') {
            contractIds.add((Id)record.ContextId__c);
        }
    }

    List<Id> inProcessContractIds = new List<Id>();
    if (!contractIds.isEmpty()) {
        List<VlocityContractServiceLog__c> inProcessLogs = [SELECT Id, cmt_107__Status__c FROM cmt_107__VlocityContractServiceLog__c WHERE cmt_107__ContextId__c IN: contractIds AND cmt_107__JobType__c = 'Create Contract' AND (cmt_107__Status__c = 'Accepted' OR cmt_107__Status__c = 'Started')];

        for (VlocityContractServiceLog__c log : inProcessLogs) {
            inProcessContractIds.add(log.cmt_107__ContextId__c);
        }
    }

    for (Id contractId : contractIds) {
        if (inProcessContractIds.contains(contractId)) continue;

        Messaging.SingleEmailMessage message = new Messaging.SingleEmailMessage();
        message.toAddresses = new String[] { 'abc@gmail.com', 'xyz@gmail.com' };
        message.subject = 'Multi-Site Processing Complete for Contract Id: ' + contractId;
        message.plainTextBody = 'Multi-Site Processing Complete for Contract Id: ' + contractId;
        Messaging.SingleEmailMessage[] messages =   new List<Messaging.SingleEmailMessage> {message};
        Messaging.SendEmailResult[] results = Messaging.sendEmail(messages);

        if (results[0].success) {
            System.debug('The email was sent successfully.');
        } else {
            System.debug('The email failed to send: ' + results[0].errors[0].message);
        }
    }
}
```

- **[Set Up The Trigger for Email Notification](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_trigger_for_email_notification_378626.htm&release=264.0.0&type=5)**  
    You set up a a trigger for the **Vlocity Contract Service Log** object.