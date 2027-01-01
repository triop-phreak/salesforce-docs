---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5772fdcbde8ee55d121b5e64e87a4384595470539e3cb9928438b2406c49c808
title: Deploy and Manage an Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_connector_library_deploy_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_connector_library_deploy_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ec2a0c142d68f01384a326dafcaf5cb45fbfaed2fd43bbf963753a16a5e477d
description: Create a connection to your source system using Connector Library, then deploy the Data Kit to activate the data ingestion. You can deploy streams on one connection at a time.
products:
  - Financial Services
release: "264"
---
# Deploy and Manage an Integration

Create a connection to your source system using Connector Library, then deploy the Data Kit to activate the data ingestion. You can deploy streams on one connection at a time.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:49.504950495049506%">
          <col style="width:50.495049504950494%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d358862e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">To use Connector Library with Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundations</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">
              <p style="margin-bottom:0;">Agent Platform Builder permission set </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">Execute Prompt Templates user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">To use Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d358862e76 ">Data Cloud org: Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

Data streams are the connections and associated data ingested into Data 360. Deploying a data stream is the final step in the setup process that activates the ingestion of data from your source system into Data 360. We recommend that you deploy a data kit only on 1 connection at a time.

1. From Setup, in the Quick Find box, find, and then select **Integration Hub**.
2. Click **Explore Connections**.
3. Select an integration and click **Next**.
4. Enter the connection name and API name.
5. Enter the client ID and client secret.
6. Click **Test Connection**.
7. Click **Save**.
    
    When the connection updates to Active, the connection is complete.
8. To activate the ingestion of data from the source system into Data 360, deploy streams.
    1. Click **Deploy Kit**.
    2. Select one or more streams.
    3. Click **Next**.
    4. Verify the credentials.
    5. Click **Save & Deploy**, and then **Close**.
9. To update the ingestion of data from the source system into Data 360, click **Manage Streams**.

#### See Also

- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [_Salesforce Help_: Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US)
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&type=5&language=en_US)
- [_Salesforce Help_: Automate Tasks with Flow](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help_: Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&type=5&language=en_US)
- [_Salesforce Help_: About Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&type=5&language=en_US)