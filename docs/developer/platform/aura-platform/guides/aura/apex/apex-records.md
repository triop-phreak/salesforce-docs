---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e15230508a3ec9eda113fb9598e68eafd911a9d23399afd96a32827671bd0e
title: Using Apex to Work with Salesforce Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-records.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0e243835874688615a3df0e1f1f6fedeb08d1df6ab43183102c08b8b3778876
products:
  - Salesforce Platform
---

# Using Apex to Work with Salesforce Records

Use Apex only if you need to customize your user interface to do more than what Lightning Data Service allows, such as using a SOQL query to select certain records. Apex provisions data that’s not managed and you must handle data refresh on your own.

The term `sObject` refers to any object that can be stored in Lightning Platform. This could be a standard object, such as Account, or a custom object that you create, such as a Merchandise object.

An `sObject` variable represents a row of data, also known as a record. To work with an object in Apex, declare it using the SOAP API name of the object. For example:


```apex_code
Account a = new Account();
MyCustomObject__c co = new MyCustomObject__c();
```

For more information on working on records with Apex, see [Working with Data in Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_data_intro.htm).

This example controller persists an updated Account record. Note that the `update` method has the `@AuraEnabled` annotation, which enables it to be called as a server-side controller action.


```apex_code
public with sharing class AccountController {

    @AuraEnabled
    public static void updateAnnualRevenue(String accountId, Decimal annualRevenue) {
        Account acct = [SELECT Id, Name, BillingCity FROM Account WHERE Id = :accountId];
        acct.AnnualRevenue = annualRevenue;

        // Perform isAccessible() and isUpdateable() checks here 
        update acct;
    }
}
```

**note:** When using Apex controllers, load the data once and pass it to child components as attributes. This approach reduces the number of listeners and minimizes server calls, which improves performance and ensures that your components show consistent data.

## Differences Between Lightning Data Service and Apex

The [`lightning:record*Form`](https://developer.salesforce.com/docs/platform/aura-platform/data-service/data-service.md) and `force:recordData` components are the easiest way to work with records. They are built on top of Lightning Data Service, which manages field-level security and sharing for you in addition to managing data loading and refresh. You can use these components for objects that are [supported by User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm)

Use Apex only if you’re working with a scenario listed at [Using Apex](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-intro.md), You can call the Apex method imperatively, such as in response to a button click, as shown in the **Loading Record Data from a Standard Object** section. Alternatively, to load record data during component initialization, use the `init` handler, as shown in the **Loading Record Data By Criteria** section. When using Apex to load or provision data, you must handle data refresh on your own by invoking the Apex method again.

## Loading Record Data from an Object

Load records from an object in an Apex controller. The following Apex controller has methods that return a list of tasks. Task is an object that isn’t supported by Lightning Data Service and the User Interface API. Therefore, we recommend using Apex to load task record data.


```apex_code
public with sharing class TaskController {

    @AuraEnabled(cacheable=true)
    public static List<Task> getTasks() {
        return [SELECT Subject, Priority, Status FROM Task];    }
}
```

This example component uses the previous Apex controller to display a list of task record data when you press a button. The `flexipage:availableForAllPageTypes` interface denotes that you can use this example on a Lightning page.

```nolang
<!-- apexForTasks.cmp -->
<aura:component implements="flexipage:availableForAllPageTypes" controller="TaskController">
    <aura:attribute name="tasks" type="Task[]"/>
    <lightning:card iconName="standard:task">
        
        <lightning:button label="Get Tasks" onclick="{!c.getMyTasks}"/>
        <aura:iteration var="task" items="{!v.tasks}">
            <p>{!task.Subject} : {!task.Priority}, {!task.Status}</p>
        </aura:iteration>
        
    </lightning:card>
</aura:component>
```

When you press the button, the following client-side controller calls the `getTasks()` method and sets the `tasks` attribute on the component. For more information about calling server-side controller methods, see [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-actions-call.md).

```javascript
// apexForTasksController.js
({
    getMyTasks: function(cmp){
        var action = cmp.get("c.getTasks");
        action.setCallback(this, function(response){
            var state = response.getState();
            if (state === "SUCCESS") {
                cmp.set("v.tasks", response.getReturnValue());
            }
        });
	 $A.enqueueAction(action);
    }
})
```

## Loading Record Data By Criteria

As we’ve learned, to load a simple list of record data, you can use base components or `force:recordData`, as shown at [Loading a Record](https://developer.salesforce.com/docs/platform/aura-platform/data-service/data-service-load-record.md). But to use a SOQL query to select certain records, use an Apex controller.

Remember that the method must be `static`, and `global` or `public`. The method must be decorated with `@AuraEnabled(cacheable=true)`.

For example, query related cases based on an account Id and limit the result to 10 records.

```apex
public with sharing class CaseController {
    @AuraEnabled(cacheable=true)
    public static List<Case> getCases(String accountId) {
        return [SELECT AccountId, Id, Subject, Status, Priority, CaseNumber
                FROM Case
                WHERE AccountId = :accountId LIMIT 10];
    }
}
```

The client-side controller loads related cases using the `init` handler. The `action.setParams()` method passes in the record Id of the account record being viewed to the Apex controller,

```javascript
// casesForAccountController.js
({
    init : function(cmp, evt) {
        var action = cmp.get("c.getCases");
        action.setParams({
            "accountId": cmp.get("v.recordId")
        });
        action.setCallback(this, function(response){
            var state = response.getState();
            if (state === "SUCCESS") {
                cmp.set("v.cases", response.getReturnValue());
            }
        });
        $A.enqueueAction(action);
    }
})
```

In your custom component, load a form that enables editing and updating of cases on an account record using `lightning:recordEditForm`, by performing these steps.

-   Query the relevant cases and set the result to the component attribute `v.cases`.
-   Iterate over the cases by passing in the case Id to the `recordId` attribute on `lightning:recordEditForm`.

The example implements the `flexipage:availableForRecordHome` and `force:hasRecordId` interfaces so you can use the example on an account record page.

```nolang
<!-- casesForAccount.cmp -->
<aura:component implements="flexipage:availableForRecordHome,force:hasRecordId" controller="CaseController">
    <aura:attribute name="cases" type="Case[]"/>
    <aura:attribute name="recordId" type="Id" />
    <aura:handler name="init" value="{! this }" action="{! c.init }"/>
    
    <aura:iteration items="{!v.cases}" var="case">
        <lightning:card title="{!case.Id}" iconName="standard:case">
            <lightning:recordEditForm objectApiName="Case" recordId="{!case.Id}">
                <lightning:inputField fieldName="Subject"/>
                <lightning:inputField fieldName="Status"/>

                <!– Read-only field -->
                <lightning:outputField fieldName="Origin" variant="label-hidden"/>

                <lightning:button label="Update case" type="submit"/>
            </lightning:recordEditForm>
        </lightning:card>
    </aura:iteration>
</aura:component>
```

**note:** The case data on the account record is managed by Lightning Data Service since it uses `lightning:recordEditForm`; therefore, the case data that’s referenced (subject, status, and origin) reflects the latest data. However, if a case on the account is deleted or a new case is added to the account, you must invoke the Apex method again to query the new results.

For read-only data, use `lightning:outputField`. To work with read-only data only, use `lightning:recordViewForm` or `lightning:recordForm`. For granular control of your UI, use `force:recordData`. For more information, see [Lightning Data Service](https://developer.salesforce.com/docs/platform/aura-platform/data-service/data-service.md).

**See Also**  


-   [Securing Data in Apex Controllers](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-crud-fls.md)

