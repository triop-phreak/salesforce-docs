---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65e137c4427e558d4bcc9adba43c45ae02d8210f682a36e998b44e0082bf8c14
title: Configure Data Streams for Claims Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_data_streams_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 464d1b292b4be448af9faa054cf3c7c490698e513499b4162b657c940869b88e
description: To pull claims data from external systems via a Data 360 zero copy connection, configure claims data streams.
products:
  - Health
release: "264"
---
# Configure Data Streams for Claims Objects

To pull claims data from external systems via a Data 360 zero copy connection, configure claims data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214666e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214666e66 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214666e66 ">
              <p>System admin profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214666e66 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214666e66 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

For real-time claims visibility, claims data streams directly from external zero copy systems into Data 360. Agentforce then accesses this data by using data model objects (DMOs). The Find Claim action fetches data via the Get Claims flow, which uses a set of fields to gather claim record details. If the set of fields is incomplete or inaccurate, the flow and action error out. To make sure that the flow and action run correctly, map claims fields for claim DMOs in data streams. You can add or remove mapped fields in the Get Claims flow by updating the Get Records elements.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. If claims data is stored in an external zero copy system, set up a [Data 360 zero copy](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&language=en_US) connection.
3. Configure a data stream for each Data Model Object that supports claims.
    
    - [Claim](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Line Item](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Participant](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Individual](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Provider](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Provider NPI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Healthcare Facility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Payment](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Coverage](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Payment Detail](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Diagnosis](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Supporting Information](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Patient Health Condition](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Care Processing Error](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)
    - [Claim Case](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)

- **[Data Model Objects for Claims Data Streams](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_claims_dmos.htm&release=264.0.0&type=5)**  
    Use these Data Model Object (DMO) field mappings when you configure data streams for claims data.

#### See Also

- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)
- [Guide to Zero Copy](https://www.salesforce.com/data/zero-copy-partner-network/guide/)
- [Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)