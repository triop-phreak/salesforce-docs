---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 025b38ec06d9d611db01a5495ee5b36b09cc4b58bf95b6de394847f826003d19
title: "Step 2: Write Apex to Send an HTTP Call to the Connected App"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-step-2__write-apex-to-send-an-http-call-to-the-connected-app.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-2__write-apex-to-send-an-http-call-to-the-connected-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f42eaf36d0d49b0d704eefa4e273db46c236bf0f8a3f2c0115a4734a9ba630ce
products:
  - Salesforce CMS
---
# Step 2: Write Apex to Send an HTTP Call to the Connected App

After you configure the remote site, write the Apex code that sends an HTTP request to the connected app to initiate the content sync. To allow the panel components to trigger the Apex methods, use the `@AuraEnabled` annotation for each method.

**important:** The endpoint must match the URL entered in the Remote Site URL field.

This Apex sample includes methods for calls to Heroku and Marketing Cloud.

```java

public with sharing class CmsControlPanelController {
    @AuraEnabled
    public static String rebuildHeroku() {
        // Instantiate a new http object
        Http h = new Http();

        // Instantiate a new HTTP request, specify the method (GET) as well as the endpoint
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://salesforcecms.herokuapp.com/build/');
        req.setMethod('POST');

        // Send the request, and return a response
        HttpResponse res = h.send(req);
        return res.getBody();
    }
    @AuraEnabled
    public static String refreshMarketingCloud() {
        // Instantiate a new http object
        Http h = new Http();

        // Instantiate a new HTTP request, specify the method (GET) as well as the endpoint
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://salesforcecms.herokuapp.com/refreshMarketingCloud/');
        req.setMethod('POST');

        // Send the request, and return a response
        HttpResponse res = h.send(req);
        return res.getBody();
    }
}

```

**See Also**

- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
- [_Apex Developer Guide_: AuraEnabled Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_AuraEnabled.htm)
