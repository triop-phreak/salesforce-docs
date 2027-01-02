---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e899165d12c8c43d402bc6e23a2dead6acff0968f3c61026eb4157866e1a3449
title: Call Center Definition Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-call-def-file.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8abc6c0602477450dd6a4ad40ed3dcb4cf26a7c3e4879e4b285a13250a30e00f
products:
  - Service Cloud
---

# Call Center Definition Files

A call center definition file specifies a set of fields and values that are used to define a call center in Salesforce for a particular softphone. Salesforce uses call center definition files to support the integration of Salesforce CRM Call Center with multiple CTI system vendors.

**important:** Open CTI is in maintenance mode and is scheduled for retirement in February 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created orgs. To ensure long-term compatibility and access to the latest innovations, we recommend transitioning your development efforts to Salesforce Voice. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1), [learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm), and [developer migration guide](https://developer.salesforce.com/docs/service/api-cti/guide/migrate-cti.html).


A call center in Salesforce CRM Call Center must have a call center definition file that works specifically with a softphone. If you build a custom softphone with Open CTI, you must write a call center definition file to support it. The first instance of a call center for a particular softphone must be defined by importing the adapter's call center definition file into Salesforce. Subsequent call centers can be created by cloning the original call center that was created with the import.

If your organization modifies a softphone or builds a new one, you must customize the softphone’s call center definition file so that it includes any additional call center information that is required. For example, if you are building a softphone for a system that supports a backup server, your call center definition file should include fields for the backup server's IP address and port number. Softphones for systems that don’t have a backup server, don’t need those fields in their associated call center definition files.

Use a text or XML editor to define a call center definition file.

**important:** The way you implement Open CTI depends on your org’s user interface. There are separate Open CTI APIs for Salesforce Classic and Lightning Experience. The `reqSalesforceCompatibilityMode` item in your call center definition file identifies the user interface you plan to use—Salesforce Classic, Lightning Experience, or both. If no value is specified, the default is `Classic`. This item is optional, but to make calls in Lightning Experience you must specify `Lightning` or `Classic_and_Lightning`.

- **[Call Center Definition File Format](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-xml.md)**  
  A call center definition file consists of three XML elements: `callCenter`, `section`, and `item`.
- **[Required Call Center Elements and Attributes](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-required.md)**  
  The call center definition file must include the required `<item>` elements in the `<section>` element.
- **[Optional Call Center Elements and Attributes](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-optional.md)**  
  The call center definition file can include optional `<item>` elements in the `<section>` element.
- **[Specify Values for \<item> Elements](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-item.md)**  
  With the exception of the `reqInternalName` `<item>`, whose value must always be specified in a call center definition file, you can specify `<item>` values either in the call center definition file or in Salesforce once the definition file has been imported.
- **[Sample Call Center Definition File](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-sample.md)**  
  Each call center definition file looks different. This example shows you what a call center definition file looks like for an org using Salesforce Classic and Lightning Experience.
