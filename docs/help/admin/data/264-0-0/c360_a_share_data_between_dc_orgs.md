---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 856426e2d789f689307ec990a3fe5e0291eed64023959cfc543acce46192871b
title: Share Data Between Data 360 Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_share_data_between_dc_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_between_dc_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69475699fcfe74547b5405d9f72b35099c8218ed9cb6acd337d279dcaa007c01
description: Share Data 360 objects, such as data lake objects (DLOs), data model objects (DMOs), and calculated insights objects (CIOs), between Data 360 instances in different regions or with other Data 360 orgs using a data share.
products:
  - Data 360
release: "264"
---
# Share Data Between Data 360 Orgs

Share Data 360 objects, such as data lake objects (DLOs), data model objects (DMOs), and calculated insights objects (CIOs), between Data 360 instances in different regions or with other Data 360 orgs using a data share.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

1. To receive data from a Data 360 org, add the org to allowlist. For more information, see [Add a Data 360 Org to Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_add_dc_org_to_allowlist.htm&type=5&language=en_US).
2. Identify the Data 360 objects you want to share and create a data share in Data 360. For more information, see [Create a Data Share](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&type=5&language=en_US).
3. To establish connectivity with another Data 360 org, create a data share target in Data 360. For more information, see [Create Data Share Target to Connect with a Data 360 Org](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_datacloud.htm&type=5&language=en_US).
4. To make the Data 360 objects accessible in the other Data 360 org, link the data share with the data share target. For more information, see [Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&type=5&language=en_US). Regardless of the type of Data 360 object shared by the source org, it is modelled as a DLO in the target Data Cloud org.
5. Accept the data share received from a Data 360 org, see [Accept Data Share Request in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_accept_data_share_request.htm&type=5&language=en_US).

- **[Add a Data 360 Org to Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_add_dc_org_to_allowlist.htm&release=264.0.0&type=5)**  
    Add the Data 360 orgs that can send data sharing requests to your org.
- **[Create Data Share Target to Connect with a Data 360 Org](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_datacloud.htm&release=264.0.0&type=5)**  
    Create a data share target in Data 360 to establish connectivity with another Data 360 org.
- **[Accept Data Share Request in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_accept_data_share_request.htm&release=264.0.0&type=5)**  
    To share data between Data 360 orgs, target orgs must accept the share requests from the source org.
- **[Billing Considerations for Data Sharing Between Data 360 Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_sharing_with_data_cloud.htm&release=264.0.0&type=5)**  
    Data Sharing Between Data 360 Orgs impacts the consumption of credits used for billing on both the source and target orgs.