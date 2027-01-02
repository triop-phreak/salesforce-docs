---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f89cfd3c397493587019586af60b91054fbe825fce1e76b2370815cc56ae22b
title: ApexTestQueueItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apextestqueueitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestqueueitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 145e4eb977ac9b6c2221d906d414f02dac12c8d0d5a6ea294ae0f899d0771d25
products:
  - Salesforce Platform
---
# ApexTestQueueItem

Represents a single Apex class in the Apex job queue.

## Version

Introduced in API version 23.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApexClassId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The Apex class whose tests are to be executed.

This field can't be updated.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### ExtendedStatus

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The pass rate of the test run.

For example: “(4/6)”. This means that four out of a total of six tests passed.

If the class fails to execute, this field contains the cause of the failure.

### ParentJobId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Read-only. Points to the `AsyncApexJob` that represents the entire test run.

If you insert multiple Apex test queue items in a single bulk operation, the queue items will share the same parent job. This means that a test run can consist of the execution of the tests of several classes if all the test queue items are inserted in the same bulk operation.
- **Relationship name:** ParentJobId
- **Relationship type:** relationship
- **Refers to:** AsyncApexJob

### ShouldSkipCodeCoverage

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Indicates whether to opt out of collecting code coverage information during Apex test runs.
- **Default value:** false

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the test.

To abort a class that is in the Apex job queue, perform an update operation on the `ApexTestQueueItem` object and set its `Status` field to `Aborted`.
- **Possible values:**
  - **Queued** — Queued
  - **Processing** — Processing
  - **Aborted** — Aborted
  - **Completed** — Completed
  - **Failed** — Failed
  - **Preparing** — Preparing
  - **Holding** — Holding

### TestRunResultId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Relationship name:** TestRunResultId
- **Relationship type:** relationship
- **Refers to:** [ApexTestRunResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestrunresult.html)

## Usage

Insert an ApexTestQueueItem object to place its corresponding Apex class in the Apex job queue for execution. The Apex job executes the test methods in the class.

The example `RunTestListener.java` class subscribes to the TestResult system topic and prints out the test results using ApexTestQueueItem and ApexTestResult. The example makes these assumptions:

- You have already set up a Java client application for Streaming API. This example uses the `org.cometd.client.BayeuxClient` created in the Java Client code example in the [*Streaming API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/).
- You have a logged in `com.sforce.soap.tooling.SoapConnection`. For examples, see the [*SOAP API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).
- The logged-in user has the View All Data permission to subscribe to the TestResult system topic, `/systemTopic/TestResult`.

**note:** Instead of Streaming API, you can use Pub/Sub API to subscribe to events. Based on gRPC API and HTTP/2, Pub/Sub API delivers binary event messages in the Apache Avro format and is more efficient than Streaming API. See the [Pub/Sub API Documentation](https://developer.salesforce.com/docs/platform/pub-sub-api/overview).

As an alternative to using ApexTestQueueItem, you can run test methods using the Salesforce CLI commands. See [Run Apex Tests](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_testing.htm) in the Salesforce DX Developer Guide.

**note:** The `RunTestListener.java` class must be instantiated after the Streaming API handshake. For example:

```
SoapConnection toolingConn; //Already set and logged in
BayeuxClient client; //Already set and logged in

//Listen on the handshake event 
boolean handshaken = client.waitFor(10 * 1000, BayeuxClient.State.CONNECTED); 
if (!handshaken) {
   System.out.println("Failed to handshake: " + client); 
   System.exit(1); 
} 
final RunTestListener = null; 
client.getChannel(Channel.META_SUBSCRIBE).addListener( 
   new ClientSessionChannel.MessageListener() { 
      public void onMessage(ClientSessionChannel channel, Message message) { 
         boolean success = message.isSuccessful(); 
         if (success) { 
            //Replace with your own classes and suites
            String apexTestClassId1 = "01pD00000007M0CIAU"; 
            String apexTestClassId2 = "01pD00000007NqtIAE";
            String apexTestSuiteId1 = "05FD00000004CDBMA2";
            String apexTestClassName1 = "Test_MyClass";
            String apexTestSuiteName1 = "TestSuite_MySuite";
            listener.runTests(new String[]{apexTestClassId1, apexTestClassId2},
               new String[]{apexTestSuiteId1}, 1, new String[]{apexTestClassName1},
               new String[]{apexTestSuiteName1});
         }
      }
   };
);
//This will subscribe to the TestRun system topic 
listener = new RunTestListener(client, toolingConn);
```

```
import java.util.HashMap;
import org.apache.commons.lang3.StringUtils;
import org.cometd.bayeux.Message;
import org.cometd.bayeux.client.ClientSessionChannel;
import org.cometd.bayeux.client.ClientSessionChannel.MessageListener;
import org.cometd.client.BayeuxClient;

import com.sforce.soap.tooling.ApexTestQueueItem;
import com.sforce.soap.tooling.ApexTestResult;
import com.sforce.soap.tooling.QueryResult;
import com.sforce.soap.tooling.SObject;
import com.sforce.soap.tooling.SoapConnection;
import com.sforce.soap.tooling.TestLevel;
import com.sforce.ws.ConnectionException;

public class RunTestListener {
   private static final String CHANNEL = "/systemTopic/TestResult";
   private SoapConnection conn;

   public RunTestListener(BayeuxClient client, SoapConnection conn) {
      this.conn = conn;  
      System.out.println("Subscribing for channel: " + CHANNEL);  
      client.getChannel(CHANNEL).subscribe(new MessageListener() {   
         @Override
         public void onMessage(ClientSessionChannel channel, Message message) {    
            HashMap data = (HashMap) message.getData();    
            HashMap sobject = (HashMap) data.get("sobject");    
            String id = (String) sobject.get("Id");    
            System.out.println("\nAysncApexJob " + id);    
            getTestQueueItems(id);
         }
     }); 
   }

   public void runTests(String[] apexTestClassIds, String[] apexTestSuiteIds,
      Integer maxFailedTests, String[] apexTestClassNames, String[] apexTestSuiteNames) {

      // All parameters are required

      if (apexTestClassIds == null && apexTestSuiteIds == null
         && apexTestClassNames == null && apexTestSuiteNames == null) {
         System.out.println("No tests to run");
         return;
      }
      String classIds = StringUtils.join(apexTestClassIds,", ");
      String suiteIds = StringUtils.join(apexTestSuiteIds,", ");
      String classNames = StringUtils.join(apexTestClassNames,", ");
      String suiteNames = StringUtils.join(apexTestSuiteNames,", ");

      String tests = null;
      Boolean skipCodeCover = false;

      try {
         System.out.println("Running async test run");
         conn.runTestsAsynchronous(classIds, suiteIds, maxFailedTests,
            TestLevel.RunSpecifiedTests, classNames, suiteNames, tests, skipCodeCover);
      } catch (ConnectionException e) {
         e.printStackTrace();
      }
   }
   public void createAndRunTestsNode(String apexTestClassName,
      String apexTestClassId, String[] apexTestMethods) {

      //Currently, the array size of TestNode objects must be 1

      //Provide a non-null class name or a non-null class ID
      if (apexTestClassName != null && apexTestClassId != null) {
         System.out.println("Specify a class name OR a class ID");
         return;
      } else if (apexTestClassName == null && apexTestClassId == null) {
         System.out.println("No tests to run");
         return;
      }

      TestsNode thisTestsNode = new TestsNode();
      thisTestsNode.setClassName(apexTestClassName);
      thisTestsNode.setClassId(apexTestClassId);
      thisTestsNode.setTestMethods(apexTestMethods);
      TestsNode[] tests = new TestsNode[] { thisTestsNode };

      try {
         System.out.println("Running async test run");
         conn.runTestsAsynchronous(null, null, -1, null, null, null, tests);
      } catch (ConnectionException e) {
         e.printStackTrace();
      }
   }

   private void getTestQueueItems(String asyncApexJobId) {
      try {   
         QueryResult res = conn     
            .query("SELECT Id, Status, ApexClassId FROM ApexTestQueueItem
               WHERE ParentJobId = '" + asyncApexJobId + "'");
         if (res.getSize() > 0) {
            for (SObject o : res.getRecords()) {     
               ApexTestQueueItem atqi = (ApexTestQueueItem) o;     
               System.out.println("\tApexTestQueueItem - "+atqi.getStatus());
               if (atqi.getStatus().equals("Completed")) {      
                  getApexTestResults(atqi.getId());     
               }    
            }   
         } else {    
            System.out.println("No queued items for " + asyncApexJobId);  
         }  
      } catch (ConnectionException e) {   
         e.printStackTrace();  
      } 
   }

   private void getApexTestResults(String apexTestQueueItemId) {
      try {   
         QueryResult res = conn     
            .query("SELECT StackTrace,Message, AsyncApexJobId,MethodName, Outcome,ApexClassId
               FROM ApexTestResult WHERE QueueItemId = '" + apexTestQueueItemId + "'");
         if (res.getSize() > 0) {
            for (SObject o : res.getRecords()) {     
               ApexTestResult atr = (ApexTestResult) o;     
               System.out.println("\tTest result for "       
                  + atr.getApexClassId() + "." + atr.getMethodName());     
               String msg = atr.getOutcome().equals("Fail") ? " - "       
                  + atr.getMessage() + " " + atr.getStackTrace() : "";     
               System.out.println("\t\tTest " + atr.getOutcome() + msg);    
            }   
         } else {    
            System.out.println("No Test Results for " + apexTestQueueItemId);   
         }  
      } catch (ConnectionException e) {
          e.printStackTrace();  
      } 
   }
}
```

