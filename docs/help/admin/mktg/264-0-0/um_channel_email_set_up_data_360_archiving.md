---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 767b83db67931c3753f34e27c2bd034cc72f139d45607c2aff22cd401ea08c28
title: Set Up Data 360 Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_data_360_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_data_360_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 924b6138d1d0831064f52925c7635fcb9999a44d62dcb6fac25304d90a5bd275
description: Data 360 archiving stores each email copy as a file in an unstructured data lake object (UDLO). A metadata record points to the file. Use it when the send volume is higher than the Email Message object supports. Files are stored in a customer-hosted Microsoft Azure Blob Storage container that you connect to Data 360.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Data 360 Archiving

Data 360 archiving stores each email copy as a file in an unstructured data lake object (UDLO). A metadata record points to the file. Use it when the send volume is higher than the Email Message object supports. Files are stored in a customer-hosted Microsoft Azure Blob Storage container that you connect to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

## Set Up Azure Blob Storage Account for Data 360 Archiving

Create an Azure Blob Storage account for Data 360 archiving. See Microsoft Entra help documentation.

1. Register an application in Microsoft Entra ID. Copy the application ID and directory ID.
2. Add a client secret to the application. Copy the secret value.
3. Grant the application the Storage Blob Data Contributor role.
4. Copy the container base URL. Use this format:
    
    ```
    https://<storage-account>.blob.core.windows.net/<container>
    ```

## Connect Azure Blob Storage Account to Data 360

Connect the newly created Azure blob storage account to Data 360.

1. Create a named credential and an external credential for the Azure Blob Storage account.
    
    See [Create Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5&language=en_US).
2. To confirm that Salesforce can write to the Azure Blob Storage account, run this anonymous Apex. Replace the named credential name, blob file name, and body as needed.
    
    See [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&type=5&language=en_US).
    
    ```
    // Build the callout URL: callout:<NamedCredentialName>/<blobPath>
    // The blob path here is appended to any folder path in the Named Credential URL.
    HttpRequest req = new HttpRequest();
    req.setEndpoint('callout:My_Azure_NC/test-file.eml');
    req.setMethod('PUT');
    
    // Required Azure Blob Storage headers.
    req.setHeader('x-ms-blob-type', 'BlockBlob');
    req.setHeader('x-ms-version', '2021-08-06');
    req.setHeader('Content-Type', 'message/rfc822');
    
    // Email file content
    req.setBody('From: apex@e360-264-poc\r\nSubject: neg test\r\n\r\nbody\r\n');
    
    Http http = new Http();
    HttpResponse res = http.send(req);
    
    System.debug('STATUS CODE: ' + res.getStatusCode());
    System.debug('STATUS: ' + res.getStatus());
    System.debug('RESPONSE BODY: ' + res.getBody());
    ```
    
    A status code of 201 confirms that the test file was written to the container.
3. Set up an Azure Blob Storage connection.
    
    See [Microsoft Azure Blob Storage Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureblob-connector.html).
4. Create an unstructured data connection that points to the Azure Blob Storage container.
    
    See [Create an Unstructured Data Connection from Azure Storage](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-udlo.html).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)
    
    Note If you only need the unstructured data lake object (UDLO) metadata, deselect **Create Search Index**. Leaving it selected increases Data 360 cost.

## Configure Data 360 Archiving

Archive and store email copies in Data 360.

1. From Setup, in the Quick Find box, enter Email Archiving, and then select **Email Archiving**.
2. Click **Configure**.
3. Select **Data 360 archiving** as the archive type, and then click **Next**.
4. For the hosting model, select **Customer hosted**, and then click **Next**.
5. Select the named credential and the Data 360 connector credential for your storage location, and then click **Next**.
6. Click **Done**.