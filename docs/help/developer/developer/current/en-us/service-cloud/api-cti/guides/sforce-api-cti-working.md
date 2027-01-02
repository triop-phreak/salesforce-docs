---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c396dafd231c66a80efb620423cf9e312ae4e1d7fe5a5762a77f205db7101be
title: Working with Open CTI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-working.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-working.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4f3ce90d933f0e6e282244eaffc0393b4cc8f00cc0aca88d7d9036d4463578
products:
  - Service Cloud
---

# Working with Open CTI

You can use Open CTI to increase agent efficiency, configure your softphone, and complete many more tasks.

**important:** Open CTI is in maintenance mode and is scheduled for retirement in February 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created orgs. To ensure long-term compatibility and access to the latest innovations, we recommend transitioning your development efforts to Salesforce Voice. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1), [learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm), and [developer migration guide](https://developer.salesforce.com/docs/service/api-cti/guide/migrate-cti.html).


With Open CTI, you can:

- Set the height or width of a softphone
- Enable or disable click-to-dial
- Return a call center definition file’s settings
- Determine if a user is in the Salesforce console
- Show or hide a softphone in the Salesforce console
- Return information about a page
- Execute an Apex method from an Apex class that’s exposed in Salesforce
- Save or update an object in Salesforce
- Search keywords in Salesforce and screen pop any matching records as defined in a softphone layout

Before developing an Open CTI implementation, learn how to connect to Open CTI and review the best practices.

- **[Connect to Open CTI](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-connecting.md)**  
  The first portion of any JavaScript code that uses the Open CTI must make the toolkit available to the JavaScript code. The syntax for this is different depending on whether you are embedding JavaScript in a Visualforce page or a page developed using any web technologies and served from a third-party domain.
- **[Open CTI Demo Adapter](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-demo-adapter.md)**  
  We’ve put together a demo adapter package that lets you test drive Open CTI for Lightning Experience. The package provides a demo softphone that highlights and demonstrates the main features of Open CTI for Lightning Experience without even connecting to a phone system.
- **[Open CTI and Security](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-security.md)**  
  We recommend that all Open CTI implementations use HTTPS in the `reqAdapterUrl` element in their call center definition file. Using HTTPS ensures that traffic between your telephony server and Salesforce is encrypted.
- **[Asynchronous Calls with](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-asynch-calls.md)**  
  Open CTI lets you issue asynchronous calls. Asynchronous calls allow the client-side process to continue instead of waiting for a callback from the server.
- **[Sample HTML Page Using Open CTI](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-sample-js.md)**  
  Each implementation of Open CTI can look different. This example shows you how to add CTI functionality to the Salesforce user interface using an HTML page.
- **[Sample Code for Using Lightning Message Service with Open CTI](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-sample-lex-message-service.md)**  
  You can use the Lightning Message Service API to communicate with an Open CTI softphone. This example displays three buttons that subscribe, publish, and remove a message channel `servicedev1_SampleMC__c`.
- **[Work with Canvas](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-canvas.md)**  
  To integrate Open CTI with external applications that require authentication methods, such as signed requests or OAuth 2.0 protocols, Salesforce recommends that you use Canvas.
- **[Work with the Console APIs for Open CTI](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-console.md)**  
  There are console-specific methods that you can use to interact with Open CTI. Use the Salesforce Console Integration Toolkit JavaScript APIs to interact with Salesforce Classic console apps.
- **[Best Practices](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-best-practices.md)**  
  When working with Open CTI, keep the following best practices in mind.
