---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b708505ecf2d3ae2adf753c018221e099be224ab5e0a9ad57e568d898d21f74c
title: Use Bulk Query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-using-bulk-query.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-using-bulk-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60a2a177d7dedd163c4c63ab7191dd3fbf63011e29a777884b7b87f51b356395
products:
  - Salesforce Platform
---

# Use Bulk Query

When you add a batch to a bulk query job, the Content-Type in the header for the request must be `text/csv`, `application/xml`, or `application/json`, depending on the content type specified when the job was created. The actual SOQL statement supplied for the batch is in plain text format.

**URI:** `/services/async/APIversion/job``/jobid/batch`

**Bulk Query Request**

```nolang
POST baseURI/job/750x00000000014/batch
X-SFDC-Session: 4f1a00D30000000K7zB!ARUAQDqAHcM...
Content-Type: [either text/csv, application/xml, or application/json depending on job]

[plain text SOQL statement]
```

Bulk API query supports both query and queryAll operations. The queryAll operation returns records that have been deleted because of a merge or delete. The queryAll operation also returns information about archived Task and Event records. For more information, see [queryAll()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_queryall.htm) in the *SOAP API Developer Guide*.

Relationship queries traverse parent-to-child and child-to-parent relationships between objects to filter and return results. You can use SOQL relationships in bulk queries. For more information about SOQL relationships, see [Using Relationship Queries](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_query_using.htm#sforce_api_calls_soql_relationships_query_using) in the *SOQL and SOSL Reference*.

Bulk API doesn’t support queries with any of the following:

-   GROUP BY, OFFSET, or TYPEOF clauses
-   Aggregate functions such as `COUNT()`
-   Date functions in GROUP BY clauses (date functions in WHERE clauses are supported)
-   Compound address fields or compound geolocations fields

## Requests, and Responses

These are example Bulk Query requests and responses.

**Create Bulk Query Batch HTTP Request**

```xml
POST baseURI/job/750x00000000014/batch
X-SFDC-Session: 4f1a00D30000000K7zB!ARUAQDqAHcM...
Content-Type: text/csv; charset=UTF-8

SELECT Name, Description__c FROM Merchandise__c
```

**Create Bulk Query Batch HTTP Response Body**

```xml
<?xmlversion="1.0" encoding="UTF-8"?>
<batchInfo
  xmlns="http://www.force.com/2009/06/asyncapi/dataload">
    <id>751x00000000079AAA</id>
    <jobId>750x00000000014</jobId>
    <state>Queued</state>
    <createdDate>2009-09-01T17:44:45.000Z</createdDate>
    <systemModstamp>2009-09-01T17:44:45.000Z</systemModstamp>
    <numberRecordsProcessed>0</numberRecordsProcessed>
    <numberRecordsFailed>0</numberRecordsFailed>
    <totalProcessingTime>0</totalProcessingTime>
    <apiActiveProcessingTime>0</apiActiveProcessingTime>
    <apexProcessingTime>0</apexProcessingTime>
</batchInfo>
```

**Get Batch Information for All Batches in a Job HTTP Request (used when PK chunking is enabled)**

```xml
GET baseURI/job/750x00000000014/batch
X-SFDC-Session: 4f1a00D30000000K7zB!ARUAQDqAHcM...
```

**Get Batch Information for All Batches in a Job HTTP Response Body**

```xml
<?xml version="1.0" encoding="UTF-8"?><batchInfoList
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <batchInfo>
  <id>751D00000004YjwIAE</id>
  <jobId>750D00000004T5OIAU</jobId>
  <state>NotProcessed</state>
  <createdDate>2011-03-10T00:59:47.000Z</createdDate>
  <systemModstamp>2011-03-10T01:00:19.000Z</systemModstamp>
  <numberRecordsProcessed>0</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>0</totalProcessingTime>
  <apiActiveProcessingTime>0</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
 <batchInfo>
  <id>751D00000004Yk1IAE</id>
  <jobId>750D00000004T5OIAU</jobId>
  <state>Completed</state>
  <createdDate>2011-03-10T00:59:47.000Z</createdDate>
  <systemModstamp>2011-03-10T01:00:19.000Z</systemModstamp>
  <numberRecordsProcessed>100000</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>1000</totalProcessingTime>
  <apiActiveProcessingTime>1000</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
 <batchInfo>
  <id>751D00000004Yk2IAE</id>
  <jobId>750D00000004T5OIAU</jobId>
  <state>Completed</state>
  <createdDate>2011-03-10T00:59:47.000Z</createdDate>
  <systemModstamp>2011-03-10T01:00:19.000Z</systemModstamp>
  <numberRecordsProcessed>100000</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>1000</totalProcessingTime>
  <apiActiveProcessingTime>1000</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
 <batchInfo>
  <id>751D00000004Yk6IAE</id>
  <jobId>750D00000004T5OIAU</jobId>
  <state>Completed</state>
  <createdDate>2011-03-10T00:59:47.000Z</createdDate>
  <systemModstamp>2011-03-10T01:00:19.000Z</systemModstamp>
  <numberRecordsProcessed>100000</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>1000</totalProcessingTime>
  <apiActiveProcessingTime>1000</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
 <batchInfo>
  <id>751D00000004Yk7IAE</id>
  <jobId>750D00000004T5OIAU</jobId>
  <state>Completed</state>
  <createdDate>2011-03-10T00:59:47.000Z</createdDate>
  <systemModstamp>2011-03-10T01:00:19.000Z</systemModstamp>
  <numberRecordsProcessed>50000</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>500</totalProcessingTime>
  <apiActiveProcessingTime>500</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
</batchInfoList>
```

**Get Batch Results HTTP Request**

```xml
GET baseURI/job/750x00000000014/batch/751x00000000030/result
X-SFDC-Session: 4f1a00D30000000K7zB!ARUAQDqAHcM...
```

**Get Batch Results HTTP Response Body**

```xml
<result-list xmlns="http://www.force.com/2009/06/asyncapi/dataload"><result>752x000000000F1</result></result-list>
```

**Get Bulk Query Results HTTP Request**

```xml
GET baseURI/job/750x00000000014/batch/751x00000000030/result/752x000000000F1
X-SFDC-Session: 4f1a00D30000000K7zB!ARUAQDqAHcM...
```

**Get Bulk Query Results HTTP Response Body**

```xml
"Name", "Description__c"
"Merchandise1", "Description for merchandise 1"
"Merchandise2", "Description for merchandise 2"
```

**XML Responses for Queries that Include ID**

If you use XML for the ContentType of a Query Job, then a query that includes ID returns the ID field twice in the XML response data. Similarly, a query that does not include ID returns a single null ID field in the XML response data. For example, a query for `SELECT ID, FirstName, LastName FROM Contact` might return an XML response with records like:

```nolang
<records xsi:type="sf:sObject" xmlns="urn:partner.soap.sforce.com">
    <sf:type>Contact</sf:type>
    <sf:Id>0038000000FrjoBQRW</sf:Id>
    <sf:Id>0038000000FrjoBQRW</sf:Id>
    <sf:FirstName>John</sf:FirstName>
    <sf:LastName>Smith</sf:LastName>
</records>
```

This is expected behavior and something to be aware of if you are accessing the full XML response data and not using WSC to access the web service response. For more information, see [Queries and the Partner WSDL](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_partner_queries.htm) in the *SOAP API Developer Guide*.

## Java Example Using WSC

This example logs in to an organization using the Partner API, then instantiates a `BulkConnection` object using the service endpoint from the Partner API login.

```java
  public boolean login() {
    boolean success = false;
    
    String userId = getUserInput("UserID: ");
    String passwd = getUserInput("Password: ");
    String soapAuthEndPoint = "https://" + loginHost + soapService;
    String bulkAuthEndPoint = "https://" + loginHost + bulkService;
    try {
      ConnectorConfig config = new ConnectorConfig();
      config.setUsername(userId);
      config.setPassword(passwd);
      config.setAuthEndpoint(soapAuthEndPoint);
      config.setCompression(true);
      config.setTraceFile("traceLogs.txt");
      config.setTraceMessage(true);
      config.setPrettyPrintXml(true);
      System.out.println("AuthEndpoint: " + 
          config.getRestEndpoint());
      PartnerConnection connection = new PartnerConnection(config);
      System.out.println("SessionID: " + config.getSessionId());
      config.setRestEndpoint(bulkAuthEndPoint);
      bulkConnection = new BulkConnection(config);
      success = true;
    } catch (AsyncApiException aae) {
      aae.printStackTrace();
    } catch (ConnectionException ce) {
      ce.printStackTrace();
    } catch (FileNotFoundException fnfe) {
      fnfe.printStackTrace();
    }
    return success;
  }
  
  public void doBulkQuery() {
    if ( ! login() ) {
      return;
    }
    try {
      JobInfo job = new JobInfo();
      job.setObject("Merchandise__c");
      
      job.setOperation(OperationEnum.query);
      job.setConcurrencyMode(ConcurrencyMode.Parallel);
      job.setContentType(ContentType.CSV);
      
      job = bulkConnection.createJob(job);
      assert job.getId() != null;
      
      job = bulkConnection.getJobStatus(job.getId());
      
      String query = 
          "SELECT Name, Id, Description__c FROM Merchandise__c";
      
      long start = System.currentTimeMillis();
      
      BatchInfo info = null;
      ByteArrayInputStream bout = 
          new ByteArrayInputStream(query.getBytes());
      info = bulkConnection.createBatchFromStream(job, bout);
      
      String[] queryResults = null;
      
      for(int i=0; i<10000; i++) {
        Thread.sleep(30000); //30 sec
        info = bulkConnection.getBatchInfo(job.getId(), 
            info.getId());
        
        if (info.getState() == BatchStateEnum.Completed) {
          QueryResultList list = 
              bulkConnection.getQueryResultList(job.getId(), 
                  info.getId());
          queryResults = list.getResult();
          break;
        } else if (info.getState() == BatchStateEnum.Failed) {
          System.out.println("-------------- failed ----------" 
              + info);
          break;
        } else {
          System.out.println("-------------- waiting ----------" 
              + info);
        }
      }
      
      if (queryResults != null) {
        for (String resultId : queryResults) {
          bulkConnection.getQueryResultStream(job.getId(), 
              info.getId(), resultId);
        }
      }
    } catch (AsyncApiException aae) {
      aae.printStackTrace();
    } catch (InterruptedException ie) {
      ie.printStackTrace();
    }
  }

```

**See Also**  


-   [How Bulk Queries Are Processed](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-bulk-query-processing.md)
-   [PK Chunking](https://developer.salesforce.com/docs/platform/api-asynch/guide/headers/async-api-headers-enable-pk-chunking.md)
-   [Walk Through a Bulk Query Sample](https://developer.salesforce.com/docs/platform/api-asynch/guide/code/asynch-api-code-curl-walkthrough.md)

