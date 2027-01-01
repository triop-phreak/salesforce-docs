---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b964ec2808bfccede9cc06adf3480eb93d133d9d601138ec1fc6d283afed0e92
title: Set Up Asset Service Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asp_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asp_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bd7d059e292fecdd61f1b2bfb8bbad9d68de5324a8f099c02d0e4d536d08d89
description: Use the guided setup to install and configure Asset Service Prediction.
products:
  - Field Service
release: "264"
---
# Set Up Asset Service Prediction

Use the guided setup to install and configure Asset Service Prediction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Connected Assets with Field Service enabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Connected Assets add-on license, contact your Salesforce account executive.</td></tr></tbody></table>

1. **[Create the Data Cloud Salesforce CRM Connection](https://help.salesforce.com/s/articleView?id=service.fs_asp_crm_connection.htm&release=264.0.0&type=5)**  
    To connect the CRM org, enable Data 360 and manually set up a connection.
2. **[Create Custom Fields](https://help.salesforce.com/s/articleView?id=service.fs_asp_custom_fields.htm&release=264.0.0&type=5)**  
    Integrate custom fields in the Asset object for accurate asset usage tracking and optimized predictive capabilities. These fields provide vital data for the AI model, leading to more precise future asset utilization predictions.
3. **[Complete Asset Service Prediction Requirements](https://help.salesforce.com/s/articleView?id=service.fs_asp_reqs.htm&release=264.0.0&type=5)**  
    In the Asset Service Prediction guided setup, the "Complete Asset Service Prediction Requirements" step configures your Salesforce organization with the necessary permissions, features, and data components required to implement and use Asset Service Prediction successfully.
4. **[Enable Field-Level Security for the Data Cloud Salesforce Connector Permission Set](https://help.salesforce.com/s/articleView?id=service.fs_asp_objects.htm&release=264.0.0&type=5)**  
    To properly configure Asset Service Prediction, ensure that the Data Cloud Salesforce Connector permission set has the necessary access to specific fields across several key objects.
5. **[Create Data Streams and Data Lake Objects](https://help.salesforce.com/s/articleView?id=service.fs_asp_data_streams.htm&release=264.0.0&type=5)**  
    Create data streams and data lake objects (DLO) to connect and associate your data with the information that is stored in Data 360. This process creates a unified view of your service history for better analysis and insights into your service operations.
6. **[Install and Enable Asset Service Prediction](https://help.salesforce.com/s/articleView?id=service.fs_asp_install.htm&release=264.0.0&type=5)**  
    During the Asset Service Prediction install, you can configure the tool and optimize its AI model for performance.
7. **[Moderate Access to AI Accelerator](https://help.salesforce.com/s/articleView?id=service.fs_asp_ai_accelerator.htm&release=264.0.0&type=5)**  
    Assign the AI Accelerator permission set to let mobile users access Asset Service Prediction.