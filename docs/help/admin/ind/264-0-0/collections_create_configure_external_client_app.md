---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6782d9410dd3bcb62689453d205b237669718ff86b5ea40b5293f500cde4f0
title: Create and Configure an External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_configure_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_configure_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d3974f4c63a47ffcede4cda2bf2651bd141d6e907b87707e2ee06e4279d4da
description: Create an external client app that enables a compliance application to integrate with Salesforce by using the relevant API. External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party apps.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Configure an External Client App

Create an external client app that enables a compliance application to integrate with Salesforce by using the relevant API. External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4164e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4164e68 ">To create local external client apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4164e68 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

1. [Create a local external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US), and enter these values for the parameters.
    
    1. In the Basic Information section, select **Local**as the distribution state.
    2. In the API section, select **OAuth**.
    3. In the API section, enter a callback URL. Provide the API end point of the compliance application.
    
    For example, `https://orgfeature.cumuluscapital.com/services/data/v64.0/connect/compliance/procedure/CollectionsAndRecovery`
2. Set the other parameters based on your business requirements, and save your changes.