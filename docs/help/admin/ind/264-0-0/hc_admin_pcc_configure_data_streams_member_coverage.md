---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80059b214d3548f159a7ad5b01ece1282e723ce7e281abbb8f65f0130fa23c98
title: Configure Data Streams for Member Coverage Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_data_streams_member_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_member_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccea3d490f737dea37b8ac1ef6f43c5751c4c37d88b328b71c30484150a23579
description: To define the member coverage data ingested into Data 360, configure member coverage data streams.
products:
  - Health
release: "264"
---
# Configure Data Streams for Member Coverage Objects

To define the member coverage data ingested into Data 360, configure member coverage data streams.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21755e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21755e66 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21755e66 ">
              <p>System admin profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21755e66 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21755e66 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Data 360 stores member plan and coverage details in the Individual, Member Plan, Coverage Benefit, Coverage Benefit Item, Coverage Benefit Item Limit, and Care Limit Type Data Model Objects (DMOs). The member coverage data graph maps member plan and coverage data with an individual record so that the member coverage subagent can access the correct information. To make sure that the subagent returns accurate results, map fields for member coverage DMOs in data streams.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. If member coverage data is stored in an external zero copy system, set up a [Data 360 zero copy](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&language=en_US) connection.
3. Configure a data stream for each Data Model Object that supports member coverages.
    
    - [Individual](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)
    - [Member Plan](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)
    - [Coverage Benefit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)
    - [Coverage Benefit Item](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)
    - [Coverage Benefit Item Limit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)
    - [Care Limit Type](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)

- **[Data Model Objects for Member Coverage](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_member_coverage_dmos.htm&release=264.0.0&type=5)**  
    To map member coverage data streams accurately, reference the required fields for each member coverage Data Model Object (DMO).

#### See Also

- [Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)