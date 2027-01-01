---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc2e78281dbfd6adc25be2eac19dd1117e73721e29cdeae84cc449c6ef7f85d0
title: Create Persistence Mapping to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_persistence_mapping_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_persistence_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb081341feeac539a5e232fe4e437df88966777d384eb916fd3089ab0d2f4f4
description: Persistence mapping specifies how data from one object, such as an opportunity or account, is persisted or saved into another object, such as a contract. It defines the relationship between the fields in different objects. Persistence mapping ensures data is correctly synced and updated across the Salesforce environment during the create and update contract actions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Persistence Mapping to Create and Update Contracts

Persistence mapping specifies how data from one object, such as an opportunity or account, is persisted or saved into another object, such as a contract. It defines the relationship between the fields in different objects. Persistence mapping ensures data is correctly synced and updated across the Salesforce environment during the create and update contract actions.

For example, using persistence mapping, the CLM admin can specify that when an opportunity is created, certain fields from that opportunity are copied into the corresponding fields in a contract object. For example, the opportunity name, amount, and close date. Persistence mapping ensures that information related to the opportunity is accurately reflected in the contract record. Configure persistence mappings to handle various scenarios, such as creating records, updating records, or syncing data between related objects. They play a crucial role in maintaining data integrity and consistency within Salesforce contracts and associated objects.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47801e58">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47801e60">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d47801e58 ">To create a persistence mapping:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d47801e60 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

After you create your context definition, search for objects and click the node and attribute icons that you want to connect to the object fields to start mapping.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Select the context definition that you want to add a mapping to.
3. On the Context Definition Details page, go to the Map Data tab.
4. Click **Add Mapping**.
5. Specify the mapping details for persistence mapping.
    1. Give your mapping a name.
        
        For example, AssestToCntrlPersistenceMapping.
    2. Provide a description. Enter additional details about the context mapping, if necessary.
    3. To set this mapping as your default mapping, select **Mark as Default**.
    4. Click **Next**.
6. To determine the mapping type, select **Hydration**, **Persistence**, and **Translation** as mapping intent and supported mapping.
7. To begin mapping, click **Map**.
    
    You’re directed to Context Mapping’s builder page to begin mapping your nodes and attributes.
8. To continue mapping, refer to the steps in the Add Context Mapping topic.
    
    After you define your context definition, its structure, and its mapping, activate it. Salesforce Contracts can now use the context definition to perform application processes with improved performance.

**See Also**

[Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US)