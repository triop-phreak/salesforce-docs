---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa4041099cdf78c863c23fbd54c933e2b774d4777206d885273a5c14d573b458
title: Apex REST Code Sample Using RestRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/rest/apex-rest-code-sample-restrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-rest-code-sample-restrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e87323c0d91d1163c5fa8530e9694cb18d2244a69034199a2510539ce064006
products:
  - Salesforce Platform
---

# Apex REST Code Sample Using RestRequest

This sample shows you how to add an attachment to a record by using the RestRequest object.

For more information about authenticating with `cURL`, see the [Quick Start](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart.htm) section of the _REST API Developer Guide_. In this code, the binary file data is stored in the RestRequest object, and the Apex service class accesses the binary data in the RestRequest object .

1.  Create an Apex class in your org from Setup by entering `Apex Classes` in the `Quick Find` box, then selecting **Apex Classes**. Click **New** and add the following code to your new class:

    

    ```apex

    @RestResource(urlMapping='/CaseManagement/v1/*')
    global with sharing class CaseMgmtService
    {

        @HttpPost
        global static String attachPic(){
            RestRequest req = RestContext.request;
            RestResponse res = Restcontext.response;
            Id caseId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
            Blob picture = req.requestBody;
            Attachment a = new Attachment (ParentId = caseId,
                                           Body = picture,
                                           ContentType = 'image/jpg',
                                           Name = 'VehiclePicture');
            insert as user a;
            return a.Id;
       }
    }

    ```

2.  Open a command-line window and execute the following `cURL` command to upload the attachment to a case:

    `curl -H "Authorization: Bearer`_sessionId_`" -H "X-PrettyPrint: 1" -H "Content-Type: image/jpeg" --data-binary @`_file_`"https://`_MyDomainName_`.my.salesforce.com/services/apexrest/CaseManagement/v1/`_caseId_`"`

    - Replace _sessionId_ with the `<sessionId>` element that you noted in the login response.
    - Replace _file_ with the path and file name of the file you want to attach.
    - Replace _MyDomainName_ with the My Domain name for your org.
    - Replace _caseId_ with the ID of the case you want to add the attachment to.
      Your command should look something like this (with the _sessionId_ replaced with your session ID and _MyDomainName_ replaced with the My Domain Name for your org):

    

    ```nolang
    curl -H "Authorization: Bearer sessionId"
    -H "X-PrettyPrint: 1" -H "Content-Type: image/jpeg" --data-binary @c:\test\vehiclephoto1.jpg
    "https://MyDomainName.my.salesforce.com/services/apexrest/CaseManagement/v1/500D0000003aCts"
    ```

    **note:** The `cURL` examples in this section don’t use a namespaced Apex class so you won’t see the namespace in the URL.

    The Apex class returns a JSON response that contains the attachment ID such as the following:

    

    ```apex
    "00PD0000001y7BfMAI"
    ```

3.  To verify that the attachment and the image were added to the case, navigate to **Cases** and select the **All Open Cases** view. Click on the case and then scroll down to the Attachments related list. You should see the attachment you just created.
