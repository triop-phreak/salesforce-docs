---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e7886edb593f6977caf8d70f9734b26c44ae01e610c6ba362927f7eb59fa6e0
title: Set Up an Endpoint in Databricks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_byom_set_up_your_endpoint_databricks.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_byom_set_up_your_endpoint_databricks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c1d55d5c4c57311c69e653153d252b41d57089a8f92e606b990c3086f2ac5b
description: Control the access to your data by setting up an endpoint connection between Databricks and Data 360.
products:
  - Data 360
release: "264"
---
# Set Up an Endpoint in Databricks

Control the access to your data by setting up an endpoint connection between Databricks and Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177051e62">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e62 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e62 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177051e92">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e92 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e92 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e92 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177051e92 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

1. Before setup, confirm that your Databricks allowlist includes the IP addresses for your region.
2. Open the Databricks workspace.
3. In the Admin section, configure the service principal.
4. Configure the model serving endpoint.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Serverless compute is required for model serving and is available with the Premium tier.
5. Grant the service principal access to the warehouse and tables using roles and the unity catalog.
6. Generate an access token for the service principal.

#### See Also

- [_Salesforce Help_: IP Addresses Used by Data 360 Services](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&release=264.0.0&type=5 "Data 360 uses these IP addresses to communicate with external services such as Amazon S3, Google Cloud Storage, Azure blob storage, Snowflake, or SFTP. If your security policy requires a strict network ACL (access control list), make sure to include these IP addresses to your allowlists.")
- [_External_: Supported Regions List](https://learn.microsoft.com/en-us/azure/databricks/resources/supported-regions#--supported-regions-list)
- [_External_: IP Addresses and Domains](https://docs.databricks.com/en/resources/supported-regions.html#ip-domain-aws)
- [_External_: Grant Roles for a Service Principal](https://docs.databricks.com/en/resources/supported-regions.html#ip-domain-aws)
- [_External_: Manage Tokens for a Service Principal](https://docs.databricks.com/en/administration-guide/users-groups/service-principals.html#manage-tokens-for-a-service-principal)
- [_External_: What is Unity Catalog?](https://docs.databricks.com/en/data-governance/unity-catalog/index.html)
- [_External_: Manage Service Principals](https://docs.databricks.com/en/administration-guide/users-groups/service-principals.html)
- [_External_: Create and Configure Model Serving Endpoints](https://docs.databricks.com/en/machine-learning/model-serving/create-manage-serving-endpoints.html)