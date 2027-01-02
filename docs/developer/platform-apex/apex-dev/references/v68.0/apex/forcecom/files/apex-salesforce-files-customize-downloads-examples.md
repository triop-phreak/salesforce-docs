---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a60db5eaad5194e88f741cdd8489760bc923cd1c27f56ee988d7ec03685802f
title: Custom File Download Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/files/apex-salesforce-files-customize-downloads-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-salesforce-files-customize-downloads-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1ae5adde46cd5f6bf3acef361bcc752b4fed5abad5349fcbfddebfa2220767a
products:
  - Salesforce Platform
---

# Custom File Download Examples

You can use Apex to customize the behavior of files upon attempted download. These examples assume that only one file is being downloaded. File download customization is available in API version 39.0 and later.

## Example

This example demonstrates a system that requires downloads to go through IRM control for some users. For a Modify All Data (MAD) user who’s allowed to download files, and whose user ID is `005xx`:



```apex
// Allow customization of the content Download experience
public with sharing class ContentDownloadHandlerFactoryImpl implements Sfc.ContentDownloadHandlerFactory {

    public Sfc.ContentDownloadHandler getContentDownloadHandler(List<ID> ids, Sfc.ContentDownloadContext context) {
        Sfc.ContentDownloadHandler contentDownloadHandler = new Sfc.ContentDownloadHandler();

        if(UserInfo.getUserId() == '005xx') {
            contentDownloadHandler.isDownloadAllowed = true;
            return contentDownloadHandler;
        } else {
            contentDownloadHandler.isDownloadAllowed = false;
            contentDownloadHandler.downloadErrorMessage = 'This file needs to be IRM controlled. You are not allowed to download it';
            contentDownloadHandler.redirectUrl ='/apex/IRMControl?Id='+ids.get(0);
            return contentDownloadHandler;
        }
    }
}
```

**note:** To refer to a MAD user profile, you can use `UserInfo.getProfileId()` instead of `UserInfo.getUserId()`.

In this example, `IRMControl` is a Visualforce page created for displaying a link to download a file from the IRM system. You need a controller for this page that calls your IRM system. As it’s processing the file, it gives an endpoint to download the file when it’s controlled. Your IRM system uses the sObject API to get the `VersionData` of this `ContentVersion`. Therefore, the IRM system needs the VersionID and must retrieve the VersionData using the MAD user.

Your IRM system is at `http://irmsystem` and is expecting the VersionID as a query parameter. The IRM system returns a JSON response with the download endpoint in a `downloadEndpoint` value.



```apex
public with sharing class IRMController {
    private String downloadEndpoint;

    public IRMController() {
        downloadEndpoint = '';
    }

    public void applyIrmControl() {
        String versionId = ApexPages.currentPage().getParameters().get('id');
        Http h = new Http();

        //Instantiate a new HTTP request, specify the method (GET) as well as the endpoint
        HttpRequest req = new HttpRequest();
        req.setEndpoint('http://irmsystem?versionId=' + versionId);
        req.setMethod('GET');

        // Send the request, and retrieve a response
        HttpResponse r = h.send(req);
        JSONParser parser = JSON.createParser(r.getBody());
        while (parser.nextToken() != null) {
            if ((parser.getCurrentToken() == JSONToken.FIELD_NAME) &&
                (parser.getText() == 'downloadEndpoint')) {
                parser.nextToken();
                downloadEndpoint = parser.getText();
                break;
            }
        }
    }

    public String getDownloadEndpoint() {
        return downloadEndpoint;
    }
}

```

## Example

The following example creates a class that implements the `ContentDownloadHandlerFactory` interface and returns a download handler that prevents downloading a file to a mobile device.



```apex
// Allow customization of the content Download experience
public with sharing class ContentDownloadHandlerFactoryImpl implements Sfc.ContentDownloadHandlerFactory {

    public Sfc.ContentDownloadHandler getContentDownloadHandler(List<ID> ids, Sfc.ContentDownloadContext context) {
        Sfc.ContentDownloadHandler contentDownloadHandler = new Sfc.ContentDownloadHandler();

        if(context == Sfc.ContentDownloadContext.MOBILE) {
            contentDownloadHandler.isDownloadAllowed = false;
            contentDownloadHandler.downloadErrorMessage = 'Downloading a file from a mobile device is not allowed.';
            return contentDownloadHandler;
        } else {
            contentDownloadHandler.isDownloadAllowed = true;
            return contentDownloadHandler;
        }
    }
}
```

## Example

You can also prevent downloading a file from a mobile device and require that a file must go through IRM control.



```apex
// Allow customization of the content Download experience
public with sharing class ContentDownloadHandlerFactoryImpl implements Sfc.ContentDownloadHandlerFactory {

    public Sfc.ContentDownloadHandler getContentDownloadHandler(List<ID> ids, Sfc.ContentDownloadContext context) {
        Sfc.ContentDownloadHandler contentDownloadHandler = new Sfc.ContentDownloadHandler();

        if(UserInfo.getUserId() == '005xx000001SvogAAC') {
            contentDownloadHandler.isDownloadAllowed = true;
            return contentDownloadHandler;
        }
        if(context == Sfc.ContentDownloadContext.MOBILE) {
            contentDownloadHandler.isDownloadAllowed = false;
            contentDownloadHandler.downloadErrorMessage = 'Downloading a file from a mobile device is not allowed.';
            return contentDownloadHandler;
        } else {
            contentDownloadHandler.isDownloadAllowed = false;
            contentDownloadHandler.downloadErrorMessage = 'This file needs to be IRM controlled. You are not allowed to download it';
            contentDownloadHandler.redirectUrl ='/apex/IRMControl?Id='+ids.get(0);
            return contentDownloadHandler;
        }
    }
}
```
