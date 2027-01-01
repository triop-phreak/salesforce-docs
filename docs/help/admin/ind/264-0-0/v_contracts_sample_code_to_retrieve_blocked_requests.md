---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83af0200c234ad270ff25ada3888aa416dd61a6e0d77aeb338bb2449943eea2b
title: Sample Code to Retrieve Blocked Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_sample_code_to_retrieve_blocked_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_code_to_retrieve_blocked_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13376fea2bf04073b9c1addc5379086806d31b153e716fdfd3aa5ea804c1f9b0
description: Modify the sample code to create an Apex class for retrieving blocked server-side document generation requests.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Sample Code to Retrieve Blocked Requests

Modify the sample code to create an Apex class for retrieving blocked server-side document generation requests.

The required input parameters for the code include:

 
| Parameter | Description |
| --- | --- |
| startTime | Start time of the timeframe to retrieve blocked requests. |
| endTime | End time of the timeframe to retrieve blocked requests. |

**Sample Code**

```java
Global class DocGenRetryBlockedBatch implements Database.Batchable<sObject> {
	private DateTime startTime;
	private DateTime endTime;
	public DocGenRetryBlockedBatch(DateTime startTime, DateTime endTime) {
    	this.startTime = startTime;
 	   this.endTime = endTime;
	}
   
	global Database.QueryLocator start(Database.BatchableContext BC) {
    	DateTime dt = System.Now().addHours(-1);
    	String query = 'SELECT Id, Type ,RequestText, TokenDataContentDocumentId , TokenData from DocumentGenerationProcess where Status =\'Blocked\' and LastModifiedDate >=:startTime and LastModifiedDate <=:endTime';
    	return Database.getQueryLocator(query);
	}


	global void execute(Database.BatchableContext BC, List<DocumentGenerationProcess> blockedList) {
    	List<DocumentGenerationProcess> ls = new List<DocumentGenerationProcess>();
    	for(DocumentGenerationProcess blockedObject:blockedList)
    	{
        	DocumentGenerationProcess myCustomObject = new DocumentGenerationProcess (
            	Type = blockedObject.Type, Status = 'InProgress',
            	RequestText= blockedObject.RequestText,
            	TokenDataContentDocumentId= blockedObject.TokenDataContentDocumentId,
            	TokenData = blockedObject.TokenData
        	);
        	ls.add(myCustomObject);  
    	}
    	insert ls;
	}
   
	global void finish(Database.BatchableContext BC) {
    	// execute any post-processing operations
     }
}
```