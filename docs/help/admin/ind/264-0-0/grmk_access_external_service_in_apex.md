---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb159a3fed8c36485f2de860c4a6f34e997b72785c145463dc06a617b96ed56
title: Access the Candid External Service in Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_access_external_service_in_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_access_external_service_in_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47f4ce1e355c5310a2003461b7bd8e3436df83676c680b273f35474d5ea894da
description: Design and test the automation that sends information from Salesforce to Candid.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Access the Candid External Service in Apex

Design and test the automation that sends information from Salesforce to Candid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Here’s an example of invoking the External Service in Apex where sfdoId is the EIN of Salesforce.org.

```
final String sfdoEin ='26-2409769';

ExternalService.CandidCharityCheck service = new ExternalService.CandidCharityCheck();

ExternalService.CandidCharityCheck.charitycheckx5fv1_Request request =
new ExternalService.CandidCharityCheck.charitycheckx5fv1_Request();
request.ein = sfdoEin;

ExternalService.CandidCharityCheck.charitycheckx5fv1_Response response =
service.charitycheckx5fv1(request);
System.debug(response);
```

To create the automation, see [Use Apex to Create a Callout to an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_apex_create_a_callout.htm&language=en_US).