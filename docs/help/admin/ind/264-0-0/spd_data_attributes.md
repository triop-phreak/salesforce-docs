---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b72ccf4ac579efbc54abef598fab6719c5a5fbe343f24119f2b7cdecfcbe4a
title: Service Process Studio Data Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040955f6b8f3e41428f38a9de0628dea7f5968f436c7b116b41c426e3d75bfe8
description: Data attributes store information that a customer provides and later make it available for use in service processes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Studio Data Attributes

Data attributes store information that a customer provides and later make it available for use in service processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

Consider an address update service process request. A service agent gathers information such as address details, accounts that need address updates, and any additional information before creating a case for this service process request.

The data attributes that are created for an address update service process are shown in this example. The data attributes to store the address information are grouped in the Address Details section. The attributes to store the accounts that need address update are grouped in the Accounts to be Updated section. The attributes to store any additional information are grouped in the Additional Details section.

![Data Attributes For Address Update Service Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/fsc_data_attributes_for_address_update_process.png)

Consider another service process request related to disputed card transactions. A service agent gathers information such as customer responses and disputed transactions before creating a case for this service process request.

The data attributes for the service process request are shown in this example. The attributes to store the customer responses are grouped in the Customer Response section. The attributes to store the transaction-related details are grouped in the Disputed Transactions section.

![Data Attributes For Report Fraud Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/fsc_attributes_report_fraud_request.png)

- **[Create Data Attributes for Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.spd_data_attributes_create.htm&release=264.0.0&type=5)**  
    Create data attributes based on the kind of information to be stored. Data attributes can be of Base or Extended types and can be grouped into sections.
- **[Group the Data Attributes into Sections](https://help.salesforce.com/s/articleView?id=ind.spd_group_the_data_attributes_into_sections.htm&release=264.0.0&type=5)**  
    When there’s a large set of data attributes to define for a service process, you can create sections and group the related data attributes within these sections. You can also reorder sections and move the data attributes from one section to another.
- **[Considerations for Selecting Base Objects](https://help.salesforce.com/s/articleView?id=ind.spd_considerations_for_selecting_base_objects.htm&release=264.0.0&type=5)**  
    Before you select a base object, we recommend that you review these considerations.