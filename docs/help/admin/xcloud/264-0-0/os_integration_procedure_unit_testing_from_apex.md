---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23686bf2f03305060e9306c38019a7a9df9925ee2096e17aa17a4f76d07f1f80
title: Integration Procedure Unit Testing from Apex (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_unit_testing_from_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_unit_testing_from_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b9b2514fb574878b9cfffafa473c0310983af19b3b00975cf5985631ba8450
description: For the managed package runtime, you can set up a test class in Apex and use it to call and test an Integration Procedure. You must mock HTTP Action responses.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Unit Testing from Apex (Managed Package)

For the managed package runtime, you can set up a test class in Apex and use it to call and test an Integration Procedure. You must mock HTTP Action responses.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The following is an example unit test of an Integration Procedure:

```
@isTest(seeAllData=true)
global with sharing class TestVlocityIntergationProcedure
{
    static testMethod void testVip()
    {
        Map<String, Object> response = (Map<String, Object>)namespace.IntegrationProcedureService.runIntegrationService('Type_Subtype',
            new Map<String, Object>{
                'AccountName' => 'Vlocity'
            }, new Map<String, Object>());
        System.assertEquals('joe@vlocity.com', response.get('ContactEmail'));
    }
}
```

Note these features of the example:

- You must use Salesforce's seeAllData property on the `@isTest` annotation. This ensures that the unit test sees the Vlocity SObject data in the org.
- The method that runs the Integration Procedure is IntegrationProcedureService.runIntegrationService.
- The namespace is `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`.
- The Type\_Subtype parameter specifies the Integration Procedure to test.

Salesforce has specific requirements for [testing HTTP callouts](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_testing_httpcalloutmock.htm). Therefore, HTTP Actions require special handling.

In Fall '19 and later releases, you can set the mock HTTP response of an Integration Procedure using the following Vlocity global method: 

```
IntegrationProcedureServiceTest.setMockHttpResponse(HttpResponse response)
```

This is required because when an Integration Procedure runs, the Vlocity Managed Package makes the HTTP callout internally.

The following is an example unit test of an Integration Procedure that includes an HTTP Action:

```
@isTest(seeAllData=true)
global with sharing class TestVlocityIntergationProcedure
{
    static testMethod void testVipWithHttpCallout()
    {
        HttpResponse res = new HttpResponse();
        res.setHeader('Content-Type', 'application/json');
        res.setBody('{"ContactEmail":"joe@vlocity.com"}');
        res.setStatusCode(200);
 
        namespace.IntegrationProcedureServiceTest.setMockHttpResponse(res);
 
        Map<String, Object> response = (Map<String, Object>)namespace.IntegrationProcedureService.runIntegrationService('Type_Subtype',
            new Map<String, Object>{
                'AccountName' => 'Vlocity'
            }, new Map<String, Object>());
 
        System.assertEquals('joe@vlocity.com', response.get('ContactEmail'));
    }
}
```

In Winter '20 and later releases, if an Integration Procedure includes more than one HTTP Action, you can set the mock HTTP responses using the following Vlocity global method:

```
IntegrationProcedureServiceTest.setMockHttpResponseByUrlOrActionName()
```

Using the Element Name of the HTTP Action is often easier. However, for some HTTP Actions, such as one within a Loop Block, you might have to specify the URL. If you specify the URL, it must be the exact URL you are calling. If it is a NamedCredential, it follows the pattern `callout:NamedCredentialName`.

The following is an example unit test of an Integration Procedure that includes two HTTP Actions:

```
@isTest(seeAllData=true)
global with sharing class TestMockHttpIP 
{
    static testMethod void testVipWithHttpCallout()
    {
        HttpResponse res1 = new HttpResponse();
        res1.setHeader('Content-Type', 'application/json');

        res1.setBody('{"ContactEmail":"joe@vlocity.com"}');
        res1.setStatusCode(200);

        namespace.IntegrationProcedureServiceTest.setMockHttpResponseByUrlOrActionName('GetContactsHttp', res1);
        
	HttpResponse res2 = new HttpResponse();
        res2.setHeader('Content-Type', 'application/json');

        res2.setBody('{"ContactEmail":"joe2@vlocity.com"}');
        res2.setStatusCode(200);

        namespace.IntegrationProcedureServiceTest.setMockHttpResponseByUrlOrActionName('callout:MyContactInfo2', res2);

		Map<String, Object> response = (Map<String, Object>)namespace.IntegrationProcedureService.runIntegrationService('Type_Subtype', 
			new Map<String, Object>{
				'AccountName' => 'Vlocity'
			}, new Map<String, Object>());

	System.assertEquals('joe@vlocity.com', response.get('ContactEmail')); 
        System.assertEquals('joe2@vlocity.com', response.get('Action2Response')); 
    }
}
```