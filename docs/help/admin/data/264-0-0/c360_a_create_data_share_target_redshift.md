---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7978cc81e6aca6520a58f77687a2085d5de28da322739354be920218580eb9aa
title: Create a Data Share Target to Connect with Amazon SageMaker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_redshift.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_redshift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faec00770e15d1e474cfbaa5a3672237c08755018fbcc882840dbde7729e7193
description: To establish connectivity with an Amazon Redshift account, create an Amazon SageMaker data share target in Data 360.
products:
  - Data 360
release: "264"
---
# Create a Data Share Target to Connect with Amazon SageMaker

To establish connectivity with an Amazon Redshift account, create an Amazon SageMaker data share target in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

1. In Data Cloud, on the Data Shares Target tab, click **New**.
2. For the connection type, select Amazon Redshift, and click **Next**.
3. Enter the display name of the data share target and your AWS account ID.
    
    Data 360 populates the API name to match the label name, but you can use a different one.
4. To connect without account verification, select the **Skip authentication** checkbox.
5. After you save, the S3 Tenant Folder populates a link.
6. Click the S3 Tenant folder link, and open the S3 folder. If you have configured PrivateLink for your Amazon Redshift instance, Data 360 Private Connect isn't required to share data from Data 360 to Amazon Redshift. The S3 Tenant folder link authenticates access to the folder containing the verification token.
7. Open the verification text file, and copy the verification token.
8. Enter the verification token in the data share target, and save the changes.
    
    You’re routed back to Data 360, and the data share target becomes active.