---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4effebd60b2a37472d38855dda80ec6aeac43193c9f331489e981a2260cdd66e
title: Using Composite Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/using-composite-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/using-composite-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 744353a80a9c492937f01df2604300134d643a4d103f6b3a7de3fb9e049a2fb4
products:
  - Salesforce Platform
---

# Using Composite Resources

The examples in this section use composite resources to improve your application’s performance by minimizing the number of round-trips between the client and server.

-   **[Execute Dependent Requests in a Single API Call](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-record-manipulation.md)**  


    The following example uses the Composite resource to execute several dependent requests all in a single call. First, it creates an account and retrieves its information. Next it uses the account data and the Composite resource’s reference ID functionality to create a contact and populate its fields based on the account data. Then it retrieves specific information about the account’s owner by using query parameters in the request string. Finally, if the metadata has been modified since a certain date, it retrieves account metadata. The composite.json file contains the composite request and subrequest data.

-   **[Update an Account, Create a Contact, and Link Them with a Junction Object](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-junction-object.md)**  


    The following example uses the Composite resource to update some fields on an account, create a contact, and link the two records with a junction object called `AccountContactJunction`. All these requests are executed in a single call. The composite.json file contains the composite request and subrequest data.

-   **[Update a Record and Get Its Field Values in a Single Request](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-batch.md)**  


    Use the Composite Batch resource to execute multiple requests in a single API call.

-   **[Upsert an Account and Create a Contact](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-upsert-example.md)**  


    The following example uses the Composite resource to upsert an account and create a contact that is linked to the account. All these requests are executed in a single call. The composite.json file contains the composite request and subrequest data.

-   **[Create Nested Records](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-sobject-tree-create.md)**  


    Use the sObject Tree resource to create nested records that share a root record type. For example, in a single request, you can create an account along with its child contacts, and a second account along with its child accounts and contacts. Once the request is processed, the records are created and parents and children are automatically linked by ID. In the request data, you supply the record hierarchies, required and optional field values, each record’s type, and a reference ID for each record, and then use the POST method of the resource. The response body will contain the IDs of the created records if the request is successful. Otherwise, the response contains only the reference ID of the record that caused the error and the error information.

-   **[Create Multiple Records](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-sobject-tree-flat.md)**  


    While the resource can be used to create nested records, you can also create multiple, unrelated records of the same type. In a single request, you can create up to two hundred records. In the request data, you supply the required and optional field values for each record, each record’s type, and a reference ID for each record, and then use the POST method of the resource. The response body will contain the IDs of the created records if the request is successful. Otherwise, the response contains only the reference ID of the record that caused the error and the error information.

-   **[Using Composite Graphs](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-composite-graph-introduction.md)**  


    Composite graphs provide an enhanced way to perform composite requests, which execute a series of REST API requests in a single call.

-   **[Using a Composite Graph](https://developer.salesforce.com/docs/platform/api-rest/guide/using-resources-composite-graph.md)**  


    This example shows how to use a composite graph synchronously. It also demonstrates how one request can use more than one composite graph.

-   **[allOrNone Parameters in Composite and Collections Requests](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-composite-allornone.md)**  


    If a Composite request uses sObject Collections, there are two or more `allOrNone` parameters that can interact, one on the Composite request and one on each sObject Collections subrequest.


