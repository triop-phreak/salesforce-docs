---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bae233a225acb12d8324b30e31b495dca50dcfbf69e39c8489414e4528e15d0f
title: Set up an Integration Definition to Connect Your Org with the NPPES Registry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_set_up_integration_definition_for_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_integration_definition_for_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 388dd7cf83f10b3f39c7c0d6ed7928826091d05b9e96270e3894663c02e24e1f
description: Use an integration definition to connect your org with the NPPES Registry. APIs work with the integration definitions to perform operations in both Salesforce and the NPPES Registry.
products:
  - Health
release: "264"
---
# Set up an Integration Definition to Connect Your Org with the NPPES Registry

Use an integration definition to connect your org with the NPPES Registry. APIs work with the integration definitions to perform operations in both Salesforce and the NPPES Registry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60770e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60770e66 ">To create an integration definition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60770e66 ">
              <p>IndustriesIntegrationFwk org permission</p>
              <p style="margin-bottom:0;">Health Cloud: Provider Network Management for providers org permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. From the Type list, select the integration type as **Apex Defined**.
    
    This approach gives you greater control over the API call out. The endpoint configuration and the input and output processors are handled in an Apex class.
4. Enter these exact names and developer names for the integration definition.
    
    Name: NPPES Service
    
    Developer Name: NPPES\_Service
5. Optionally, enter a description.
6. Click **Save**.
7. From the integration definition’s quick action menu, click **Activate**.