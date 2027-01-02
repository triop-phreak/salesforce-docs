---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9465dc3877c82ed51d215895848f3fba728558d7f60064e8c1577e58cb94243
title: Queueable Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/queueable/apex-class-system-queueable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-queueable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 978a38b7d24ae50f933058c1f15ee913ff66fda37523c7cd3048f48e71c15599
products:
  - Salesforce Platform
---

# Queueable Interface

Enables the asynchronous execution of Apex jobs that can be monitored.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

To execute Apex as an asynchronous job, implement the `Queueable` interface and add the processing logic in your implementation of the `execute` method.

To implement the `Queueable` interface, you must first declare a class with the `implements` keyword as follows:


```apex
public with sharing class MyQueueableClass implements Queueable {
```

Next, your class must provide an implementation for the following method:


```apex
public void execute(QueueableContext context) {
    // Your code here
}
```

Your class and method implementation must be declared as `public` or `global`.

To submit your class for asynchronous execution, call the `System.enqueueJob` by passing it an instance of your class implementation of the `Queueable` interface as follows:


```apex
ID jobID = System.enqueueJob(new MyQueueableClass());
```

-   **[Queueable Methods](#queueable-methods)**  

-   **[Queueable Example Implementation](#queueable-example-implementation)**  


**See Also**  


-   [*Apex Developer Guide*: Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-queueing-jobs.html)

## Queueable Methods

The following are methods for `Queueable`.

-   **[execute(context)](#executecontext)**  


    Executes the queueable job.


### execute(context)

Executes the queueable job.

#### Signature

`public void execute(QueueableContext context)`



#### Parameters

-   **_context_**: Type: [QueueableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/queueablecontext/apex-interface-system-queueablecontext.md#queueablecontext-interface) Contains the job ID.

#### Return Value

Type: Void

## Queueable Example Implementation

This example is an implementation of the `Queueable` interface. The `execute` method in this example inserts a new account.


```apex
public with sharing class AsyncExecutionExample implements Queueable {
    public void execute(QueueableContext context) {
        Account a = new Account(Name='Acme',Phone='(415) 555-1212');
        insert as user a;        
    }
}
```

To add this class as a job on the queue, call this method:


```apex
ID jobID = System.enqueueJob(new AsyncExecutionExample());
```

After you submit your queueable class for execution, the job is added to the queue and will be processed when system resources become available. You can monitor the status of your job programmatically by querying AsyncApexJob or through the user interface in Setup by entering `Apex Jobs` in the `Quick Find` box, then selecting **Apex Jobs**.

To query information about your submitted job, perform a SOQL query on AsyncApexJob by filtering on the job ID that the `System.enqueueJob` method returns. This example uses the jobID variable that was obtained in the previous example.


```apex
AsyncApexJob jobInfo = [SELECT Status,NumberOfErrors FROM AsyncApexJob WHERE Id=:jobID WITH SYSTEM_MODE];
```

Similar to future jobs, queueable jobs don’t process batches, and so the number of processed batches and the number of total batches are always zero.

### Testing Queueable Jobs

This example shows how to test the execution of a queueable job in a test method. A queueable job is an asynchronous process. To ensure that this process runs within the test method, the job is submitted to the queue between the `Test.startTest` and `Test.stopTest` block. The system executes all asynchronous processes started in a test method synchronously after the `Test.stopTest` statement. Next, the test method verifies the results of the queueable job by querying the account that the job created.


```apex
@IsTest
public with sharing class AsyncExecutionExampleTest {
    @IsTest
    static void test1() {
        // startTest/stopTest block to force async processes 
        //   to run in the test.
        Test.startTest();
        System.enqueueJob(new AsyncExecutionExample());
        Test.stopTest();
        
        // Validate that the job has run
        // by verifying that the record was created.
        // This query returns only the account created in test context by the 
        // Queueable class method.
        Account acct = [SELECT Name,Phone FROM Account WHERE Name='Acme' WITH USER_MODE LIMIT 1];
        Assert.isNotNull(acct);
        Assert.areEqual('(415) 555-1212', acct.Phone);
    }
}
```

**note:** The ID of a queueable Apex job isn’t returned in test context—`System.enqueueJob` returns `null` in a running test.

