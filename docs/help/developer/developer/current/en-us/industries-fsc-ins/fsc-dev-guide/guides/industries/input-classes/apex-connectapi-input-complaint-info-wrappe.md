---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 829f3b1cffc0a9b5237974d481b6fc62cc6a4007ae3f173e70109c339ba1a08b
title: ConnectApi.ComplaintInfoWrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/input-classes/apex-connectapi-input-complaint-info-wrappe.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-complaint-info-wrappe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a511df81ed5ffab375a178714f0e93ed44b069b5af4edaf4ccf9a17732436fdc
products:
  - Financial Services
---

# ConnectApi.ComplaintInfoWrapper

Input representation of the complaint details.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|ID of the account associated with the complainant.|Optional|58.0|
|`additionalInfo`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), [`ConnectApi.GenericObjectWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-generic-object-wrappe.md)>|Additional details of the complaint.|Optional|58.0|
|`complaintSubType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Subtype of the complaint. Possible values are:<ul><li>`Account Opening/Closure`</li><li>`Attempts to Collect Debt not Owed`</li><li>`Auto Debit Mandate`</li><li>`Cash not Dispensed`</li><li>`Communication Tactics`</li><li>`Credit Limit Changed`</li><li>`Credit Report / Credit Score`</li><li>`Delays / Timescales`</li><li>`Disputes over sum/charges`</li><li>`Errors / not following instructions`</li><li>`Fraud Handling`</li><li>`Inaccessible ATMs`</li><li>`Inaccessible Branch Entrances`</li><li>`Inaccessible Website`</li><li>`Inaccessible Mobile banking features`</li><li>`Misleading Advertising`</li><li>`Mobile Banking - Features or Functionality`</li><li>`No Written Notification About Debt`</li><li>`Online Banking Features or Functionality`</li><li>`Other General Admin/Customer Service`</li><li>`Others`</li><li>`Problem when Making Payments`</li><li>`Product Disclosure Information`</li><li>`Product Performance/Features`</li><li>`Unauthorized Transaction(s)Unclear Arrangement`</li><li>`Unclear Guidance`</li><li>`Unsuitable Advice`</li></ul>|Required|58.0|
|`complaintType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Type of the complaint. Possible values are:<ul><li>`Accessibility Issues`</li><li>`Advising, Selling and Arranging`</li><li>`Digital or Technology`</li><li>`Financial Hardships or Collections`</li><li>`General Admin/ Customer Service`</li><li>`Information, sums/charges or product performance`</li><li>`Lending / Credit`</li><li>`Marketing or Corporate Communications`</li><li>`Others`</li><li>`Transaction Related`</li></ul>|Required|58.0|
|`description`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Description of the complaint.|Optional|58.0|
|`email`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Email ID of the complainant.|Optional|58.0|
|`incidentDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Date the complaint-related incident occurred.|Required|58.0|
|`priority`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Priority of the complaint. Possible values are:<ul><li>`Critical`</li><li>`High`</li><li>`Low`</li><li>`Medium`</li></ul>The default value is `Medium`.|Optional|58.0|
|`productType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Product type related to the complaint. Possible values are:<ul><li>`ATM / debit card`</li><li>`Credit Card or Prepaid Card`</li><li>`Insurance`</li><li>`Investments`</li><li>`Merchant Services`</li><li>`Mobile / electronic banking`</li><li>`Money transfers, virtual currency, and money services`</li><li>`Mortgage / Home Finance`</li><li>`Other`</li><li>`Personal Loan / other loans`</li><li>`Vehicle loan or lease`</li></ul>|Optional|58.0|
|`receivedDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Date of reporting for the complaint.|Required|58.0|
|`status`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Resolution status of the complaint. Possible values are:<ul><li>`In Review`</li><li>`Pending`</li><li>`Resolved`</li><li>`Submitted`</li></ul>The default value is `Submitted`.|Optional|58.0|
|`subject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Subject of the complaint.|Optional|58.0|

