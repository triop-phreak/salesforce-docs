---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a005c8465875c0191544cf3c74199a5c84edf057eaa25d1657e4e7e6ff91ec7b
title: Set Up Prior Authorization Request Deduplication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_prior_auth_request_deduplication_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_prior_auth_request_deduplication_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2b002f1f6eb3d1a609f2b6357ec732a9c26e4c2078514795562827e94fb8018
description: Help your users manage prior authorization requests by maintaining clean and accurate data. To resolve prior authorization request case records, turn on Deduplication of Prior Authorization Requests in Setup. Unify your data across systems by enabling Data 360. Then, deploy the required data kits and configure the Identify and Resolve Duplicate Prior Authorization Requests flow. Finally, embed the flow on the case record page.
products:
  - Health
release: "264"
---
# Set Up Prior Authorization Request Deduplication

Help your users manage prior authorization requests by maintaining clean and accurate data. To resolve prior authorization request case records, turn on Deduplication of Prior Authorization Requests in Setup. Unify your data across systems by enabling Data 360. Then, deploy the required data kits and configure the Identify and Resolve Duplicate Prior Authorization Requests flow. Finally, embed the flow on the case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Data 360</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103115e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103115e68 ">To use Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103115e68 ">Data Coud Architect and Data Cloud User permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103115e68 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103115e68 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Only prior authorization requests with an Inpatient - Physical Health Review or Outpatient - Physical Health Review request type qualify for deduplication.

1. From Setup, in the Quick Find box, enter Utilization Management Settings and select **Utilization Management Settings**.
2. In the Data Cloud One tab, set up Data 360 and configure the SSOT packages, permission sets, and data source connections for Utilization Management. See [Set Up and Maintain](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&type=5&language=en_US).
3. Turn on **Deduplication of Prior Authorization Requests**.
4. To access the Prior Auth Flattened Table data model object (DMO), data streams, data lake objects, and data transforms, deploy the HealthCloud Administrative and Utilization Management data kits.
    
    1. In the Deploy Data Kits section, click **Deploy Data Kits**.
    2. Select a data space.
    3. Click **Deploy** for the HealthCloud Administrative and then the Utilization Management data kits.
    
    Make sure to deploy the HealthCloud Administrative data kit first, followed by the Utilization Management data kit. The Health Cloud data kit contain components used in the Utilization Management data kit.
5. Review the Flatten UM Prior Auth Data batch data transform and the Prior Auth Flattened Table DMO. Schedule the batch data transform as required.
6. Review the deduplication flow, then clone and configure it as required.
    1. From Setup, in the Quick Find box, enter Flows and select **Flows**.
    2. Find and select Identify and Resolve Duplicate Prior Authorization Requests.
    3. Verify that all the flow elements and attributes are configured correctly.
    4. In the Get Unified Prior Authorization Request Cases element, check that the selected Data Cloud object is Prior Auth Flattened Table.
    5. Click **Save As**.
    6. Enter a name and description for the flow.
    7. Save your changes and activate the flow.
7. [Add the Identify and Resolve Duplicate Prior Authorization Requests flow to the case record page.](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US)