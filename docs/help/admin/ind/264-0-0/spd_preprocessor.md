---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b41a230734e5da49550c603b20d8e6d91edc0fab500fb10fa63e4cbb08072ce
title: Service Process Studio Preprocessors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_preprocessor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_preprocessor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ea3563eb6e0a76c23b1612ef73a0a21b475f486e64b2c5168016aabd3e1c173
description: A preprocessor represents business logic that must be run before creating a case for a service process request. For example, business logic for a checkbook request rejects a new request if there's an active request pending.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Studio Preprocessors

A preprocessor represents business logic that must be run before creating a case for a service process request. For example, business logic for a checkbook request rejects a new request if there's an active request pending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

Developers can create an Apex Class to implement the business logic required for a service process. Build this Apex class by implementing the ServiceProcessRequestPreProcessor Interface to ensure that they’re visible in the Service Process Studio to associate with a service process definition.

Also, as an admin, ensure that you associate this Apex Class to the required service process definition in the Service Process Studio so that the Service Catalog Request Connect API invokes this Apex class automatically when a case is created for the relevant service process request. The following example illustrates associating an Apex Class with a service process definition in the Service process Studio.

![APEX Class](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/add_apex_class.png)

#### See Also

- [Industries Common Resources Developer Guide: ServiceProcessRequestPreProcessor Interface](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/apex_interface_industriesserviceprocess_ServiceProcessRequestPreProcessor.htm)