---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0a311d618c05c090b07623d5f1c010688f7baa6b28360e0ce1657aaefaca96
title: Install the Service Data Kit for Service Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94db30d44949239544fb3f85689675f0d571f44516596cc9fcbe06e6208953d5
description: The Service data kit includes the Service data bundle and additional data bundles for Knowledge and Einstein Conversation Mining based on the configuration of your Service Cloud. These bundles provide the necessary data streams, data model objects, and data mappings for Service Intelligence.
products:
  - Service Cloud
release: "264"
---
# Install the Service Data Kit for Service Intelligence

The Service data kit includes the Service data bundle and additional data bundles for Knowledge and Einstein Conversation Mining based on the configuration of your Service Cloud. These bundles provide the necessary data streams, data model objects, and data mappings for Service Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. **[Install the Service Data Kit](https://help.salesforce.com/s/articleView?id=service.service_intelligence_install_data_kit_task.htm&release=264.0.0&type=5)**  
    First, install the Service Data Kit.
2. **[Set Up Service Data in Data 360](https://help.salesforce.com/s/articleView?id=service.service_intelligence_setup_data_in_dc_task.htm&release=264.0.0&type=5)**  
    Next, deploy the Service data bundles as data streams in Data 360.
3. **[Deploy the Einstein Conversation Mining Insights Data Stream](https://help.salesforce.com/s/articleView?id=service.service_intelligence_deploy_ecm_data_stream_task.htm&release=264.0.0&type=5)**  
    If you have Einstein Conversation Mining enabled, you must deploy the Einstein Conversation Mining Insights data stream. This data stream is deployed using an ingestion API connector to include conversation insights data.
4. **[Deploy the Knowledge Article Views Data Stream](https://help.salesforce.com/s/articleView?id=service.service_intelligence_deploy_ka_data_stream_task.htm&release=264.0.0&type=5)**  
    If you have Knowledge enabled for Service, you must deploy the Knowledge Article Views data stream. This data stream is deployed using an ingestion API connector to include articles view data.
5. **[Enable Data Governance Permissions for Service Intelligence Objects](https://help.salesforce.com/s/articleView?id=service.service_intelligence_dc_obj_access.htm&release=264.0.0&type=5)**  
    To customize access to Data 360 objects used by Service Intelligence, grant object access according to your chosen Data Governance policy.

#### See Also

- [Install Standard Data Bundles Powered by Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&type=5&language=en_US)
- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&type=5&language=en_US)