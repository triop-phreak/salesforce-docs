---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86b2066aba825ef572acf5c562902998b9a1fd6d379425cd17df96e6eaecb98b
title: View the Standard ContractsContextDefinition Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_view_the_standard_contractscontextdefinition_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_the_standard_contractscontextdefinition_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54ee400bdbe7774a2e233491b6ecccd51057689e753e66609659f546854df6e8
description: "After you turn on the Context Service for Salesforce Contracts setting, the default ContractsContextDefinition mapping is available. Use the predefined definition to create and update contracts. The definition includes six mappings: three hydration and three persistence mappings for the Opportunity, Order, and Quote standard objects."
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View the Standard ContractsContextDefinition Mapping

After you turn on the Context Service for Salesforce Contracts setting, the default ContractsContextDefinition mapping is available. Use the predefined definition to create and update contracts. The definition includes six mappings: three hydration and three persistence mappings for the Opportunity, Order, and Quote standard objects.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important You can’t edit or delete a standard context definition that’s shipped with Salesforce Contracts. You can extend or clone it and make your modifications.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62230e58">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62230e60">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d62230e58 ">To view context definitions:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d62230e60 ">
              <p style="margin-bottom:0;">Context Service Run Time User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. To view the predefined context definitions, go to the Standard Definitions tab.
3. Click **ContractsContextDefinition**.
4. To view the nodes and associated attributes, go to the Structure tab.
5. To view the mappings, go to the Map Data tab.
    
    The map data has six mappings, one each for hydration and persistence for the Opportunity, Order, and Quote standard Salesforce objects.
6. To view the mapping details, click the down arrow next to the mapping source name, and select **View sObject Mapping**.
    
    For example, OppToCntrHydrationMapping shows the mapping of fields from the Opportunity object to the corresponding fields in the cache.
7. To view the mapping details, click the down arrow next to the mapping source, and select **View Input Mapping**.
    
    The ContractCache is the parent node, and SalesContractLineCache is the child node.

**See Also**

[View, Edit, and Delete Saved Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&type=5&language=en_US)