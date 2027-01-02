---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99b4d3c7096c31c0f90bf465234c7a51342245671552d40d778ba642cf39c38a
title: AsyncCondition Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-txnsecurity/asynccondition/apex-interface-txnsecurity-asynccondition-interface.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-txnsecurity-asynccondition-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41996cf9f13ae546ef8ee312937a31cfbc0bcbe10dcd208187be3eb2331955a5
products:
  - Salesforce Platform
---

# AsyncCondition Interface

Allows an implementing class to make asynchronous Apex calls. This interface is used only for transaction security Apex policies created in Real-Time Event Monitoring.

## Namespace

[TxnSecurity](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-txnsecurity.md)

## Usage

If you make an [Asynchronous Apex](https://trailhead.salesforce.com/en/content/learn/modules/asynchronous_apex) call in the class that implements your transaction security policy condition, the class must implement the `TxnSecurity.AsyncCondition` interface in addition to `TxnSecurity.EventCondition`. Use Asynchronous Apex instead of Apex callouts and DML statements, neither of which is allowed in transaction security Apex policies.

Apex offers multiple ways to run your Apex code asynchronously and all are supported in the `TxnSecurity.AsyncCondition` interface.

This interface has no methods.

-   **[AsyncCondition Example Implementation](#asynccondition-example-implementation)**  


**See Also**  


-   [*Apex Developer Guide*: Asynchronous Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-async-overview.html)

## AsyncCondition Example Implementation

Here’s an example implementation of the `TxnSecurity.AsyncCondition` interface. The transaction security policy triggers when a user logs in. In the example, ExternalValidation__c is a custom object that contains information from an external validation system. The result of the SOQL query on ExternalValidation__c determines whether to block the user from logging in. The policy then queues the `CalloutToExternalValidator` class for asynchronous execution. When it executes, the `CalloutToExternalValidator` class makes an external call to the validation system to update it with information about this log in event. Because `CalloutToExternalValidator` is triggered by Asynchronous Apex, you must implement the `TxnSecurity.AsyncCondition` interface in the `ExternallyValidatedLoginCondition` Apex class along with the usual `TxnSecurity.EventCondition` interface.


```apex
global class ExternallyValidatedLoginCondition implements TxnSecurity.EventCondition, TxnSecurity.AsyncCondition {
    public boolean evaluate(SObject event) {
        LoginEvent loginEvent = (LoginEvent) event;
        Boolean userBlocked = [select blocked from ExternalValidation__c where loginId = loginEvent.UserId][0].Blocked;
 
        System.enqueueJob(new CalloutToExternalValidator(loginEvent.SourceIp, loginEvent.LoginUrl));
        return userBlocked;
    }
}
 
public class CalloutToExternalValidator implements Queueable {
    private String sourceIp;
    private String loginUrl;
 
    public CalloutToExternalValidator(String sourceIp, String loginUrl) {
        this.sourceIp = sourceIp;
        this.loginUrl = loginUrl;
    }
 
    public void execute(QueueableContext context) {
        // callout to external validation service
        // pass sourceIp, loginUrl
                
        // update ExternalValidation__c
    }
}
```

