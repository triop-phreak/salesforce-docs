---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4329cdba2735381e960b052bd0d5b59e579132a462a5d900852c8d0d40a929b3
title: Queueable Interface
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_System_Queueable.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Queueable.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bfde7366be2b100d1ddaeea9e38f4be56ab101b7edb75dfc7cac190601d6326
description: Enables the asynchronous execution of Apex jobs that can be monitored.Executes the queueable job.
---
# Queueable Interface

Enables the asynchronous execution of Apex jobs that can be monitored.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

## Usage

To execute Apex as an asynchronous job, implement the Queueable interface and add the processing logic in your implementation of the execute method.

To implement the Queueable interface, you must first declare a class with the implements keyword as follows:

public with sharing class MyQueueableClass implements Queueable {

Next, your class must provide an implementation for the following method:

public void execute(QueueableContext context) {
    // Your code here
}

Your class and method implementation must be declared as public or global.

To submit your class for asynchronous execution, call the System.enqueueJob by passing it an instance of your class implementation of the Queueable interface as follows:

ID jobID = System.enqueueJob(new MyQueueableClass());

- **[Queueable Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Queueable.htm#apex_System_Queueable_methods)**
- **[Queueable Example Implementation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Queueable.htm#apex_Queueable_example)**

#### See Also

- [_Apex Developer Guide_: Queueable Apex](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_queueing_jobs.htm "Apex Developer Guide: Queueable Apex - HTML (New Window)")

## Queueable Methods

The following are methods for Queueable.

- **[execute(context)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Queueable.htm#apex_System_Queueable_execute)**  
    Executes the queueable job.

### execute(context)

Executes the queueable job.

#### Signature

public void execute(QueueableContext context)

#### Parameters

- **context**: Type: [QueueableContext](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_system_queueablecontext.htm#apex_interface_system_queueablecontext "Represents the parameter type of the execute() method in a class that implements the Queueable interface and contains the job ID. This interface is implemented internally by Apex.") Contains the job ID.

#### Return Value

Type: Void

## Queueable Example Implementation

This example is an implementation of the Queueable interface. The execute method in this example inserts a new account.

public with sharing class AsyncExecutionExample implements Queueable {
    public void execute(QueueableContext context) {
        Account a = new Account(Name='Acme',Phone='(415) 555-1212');
        insert as user a;        
    }
}

To add this class as a job on the queue, call this method:

ID jobID = System.enqueueJob(new AsyncExecutionExample());

After you submit your queueable class for execution, the job is added to the queue and will be processed when system resources become available. You can monitor the status of your job programmatically by querying AsyncApexJob or through the user interface in Setup by entering Apex Jobs in the Quick Find box, then selecting **Apex Jobs**.

To query information about your submitted job, perform a SOQL query on AsyncApexJob by filtering on the job ID that the System.enqueueJob method returns. This example uses the jobID variable that was obtained in the previous example.

AsyncApexJob jobInfo = \[SELECT Status,NumberOfErrors FROM AsyncApexJob WHERE Id=:jobID WITH SYSTEM\_MODE\];

Similar to future jobs, queueable jobs don’t process batches, and so the number of processed batches and the number of total batches are always zero.

### Testing Queueable Jobs

This example shows how to test the execution of a queueable job in a test method. A queueable job is an asynchronous process. To ensure that this process runs within the test method, the job is submitted to the queue between the Test.startTest and Test.stopTest block. The system executes all asynchronous processes started in a test method synchronously after the Test.stopTest statement. Next, the test method verifies the results of the queueable job by querying the account that the job created.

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
        Account acct = \[SELECT Name,Phone FROM Account WHERE Name='Acme' WITH USER\_MODE LIMIT 1\];
        Assert.isNotNull(acct);
        Assert.areEqual('(415) 555-1212', acct.Phone);
    }
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

The ID of a queueable Apex job isn’t returned in test context—System.enqueueJob returns null in a running test.