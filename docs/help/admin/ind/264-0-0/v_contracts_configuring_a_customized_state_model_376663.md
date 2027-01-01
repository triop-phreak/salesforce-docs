---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd300fc4e4dc98eb312a1be52517b4a514d08ba7a697f581bd81d1e8f672e4d
title: Configure a Customized State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_a_customized_state_model_376663.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_customized_state_model_376663.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828254be87a246043124d220ba20c39cc72116bcc88cbbe191772d2aba37708f
description: Configure a customized state model for your users.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure a Customized State Model

Configure a customized state model for your users.

1. Before you can use the State Model functionality, you must enable it. If you already did this after installing or upgrading, you can skip this step. If not, complete the following steps.
    1. Go to **Setup**, in the QuickFind box, enter **Custom Settings**.
    2. Click **T**, find **Trigger Setup** and click **Manage**.
    3. Click **Contract.EnableStateModel** and select the checkbox **Trigger On**.
    4. Click **Save**.
2. Create the necessary **Contract Status** picklist values. See [Creating Contract Status Picklist Values](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&release=264.0.0&type=5 "You probably have these picklist values already added, but verify the contract status picklist values using this procedure.").
    
    The **Contract.Status** field drives the Contract State Model. You can configure picklist values in the **Contract.Status** field. Three values—**Default**, **In Approval Process**, and **Activated**—are included by default.
3. Go to the Vlocity State Models tab.
    
    ![Example list of state model screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/statemodel.png)
4. Click **New**.
    
    ![New Vlocity state model screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/statemodelnew.png)
5. Define the fields as follows.
    1. In the Vlocity State Model name, enter the name of your state model.
    2. In the Object API Name field, select the Object API.
    3. In the Field API Name field, select the Field API.
    4. In the Type Field Name field, enter the API name of the Contract Type field on the Contract record. Example: vlocity\_cmt\_\_ContractType\_\_c.
    5. In the Type Field Value field, enter the name of the contract type to which you want to assign this state model.
6. Click **Save**.
7. Click the **Related** tab.
8. Set up the legal state transitions.
    
    1. Click **New**.
    2. In the **State Name** field, enter the name of a state for this state model.
    3. Click **Save**.
    4. Repeat the previous three steps until you've added all the state transitions for this model.
    
    ![New Vlocity state information screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/statemodelnewstate.png)