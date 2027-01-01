---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9436c6793cbff19cc0e6cb25a8fb05bb0feea02fa8f8c3b8a126de0bc9564791
title: Using the Omnistudio Build Tool with OmniOut (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_omniout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_omniout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7827f5e6ac91707bbd54fef4e529fae4213be04ae0bbddd592d3e5abf0e414b
description: For the managed package runtime, if you use OmniOut, follow these instructions.
products:
  - Omnistudio
release: "264"
---
# Using the Omnistudio Build Tool with OmniOut (Managed Package)

For the managed package runtime, if you use OmniOut, follow these instructions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To retrieve the Omniscripts that are part of the OmniOut deployment, run this command:

```
vlocity -propertyfile <filepath> -job <filepath> runJavaScript -js omniOutRetrieve.js
```

Retrieved files are exported into the folder OmniOut/scripts in your project.

For LWC Omniscripts, define a job file with the query.

```
projectPath: ./
queries: 
  - VlocityDataPackType: OmniScript
    query: Select Id, %vlocity_namespace%__Type__c, %vlocity_namespace%__SubType__c, %vlocity_namespace%__Language__c from %vlocity_namespace%__OmniScript__c where %vlocity_namespace%__IsActive__c = true AND %vlocity_namespace%__IsProcedure__c = false AND %vlocity_namespace%__Type__c = 'lwc' AND  %vlocity_namespace%__SubType__c in ('oplOmni', 'typeaheadExample')
```

Then run this command:

```
vlocity -propertyfile <filepath> -job <filepath> runJavaScript -js lwcOmniOutRetrieve.js
```