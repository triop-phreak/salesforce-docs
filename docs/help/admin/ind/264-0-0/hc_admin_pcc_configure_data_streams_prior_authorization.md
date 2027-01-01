---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d9ca462f1162beab8f0c4150aaab98209513ce6f6e4e718252e9948a1c824a
title: Configure Data Streams for Prior Authorization Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_data_streams_prior_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_prior_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9a3eefe427549b3e9fbeb0b454cbf3837534c10313c64a653aeb7d2c89373ea
description: To pull prior authorization data from external systems via a Data Cloud zero copy connection, configure prior authorization data streams.
products:
  - Health
release: "264"
---
# Configure Data Streams for Prior Authorization Objects

To pull prior authorization data from external systems via a Data Cloud zero copy connection, configure prior authorization data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167005e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167005e69 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167005e69 ">
              <p>System admin profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167005e69 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167005e69 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

For real-time prior authorization visibility, prior authorization data streams directly from external zero copy systems into Data Cloud. Agentforce then accesses this data by using Data Model Objects (DMOs).

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. If prior authorization data is stored in an external zero copy system, set up a [Data 360 zero copy](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&language=en_US) connection.
3. Configure a data stream for each Data Model Object that supports prior authorizations.
    
    - [Case](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Care Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Care Request Item](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Care Request Drug](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Provider](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Provider NPI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Facility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)
    - [Individual](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)

- **[Data Model Objects for Prior Authorization Data Streams](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_prior_authorization_dmos.htm&release=264.0.0&type=5)**  
    Use these Data Model Object (DMO) field mappings when you configure data streams for prior authorization data.

#### See Also

- [Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)