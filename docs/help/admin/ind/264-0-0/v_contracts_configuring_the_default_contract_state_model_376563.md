---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 923684f7c66da1c49f10caa7465dba035814c9c19588c105889c0cba5f269e59
title: Configure the Default Contract State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_the_default_contract_state_model_376563.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_default_contract_state_model_376563.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6904f6dc04c685765d7ce8e26ad89941f9f37d5c9174c001dcb991a4d27c3d49
description: Enable and configure the default contract state model for your users.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure the Default Contract State Model

Enable and configure the default contract state model for your users.

1. Before you can use the State Model functionality, you must enable it. If you already did this after installing or upgrading, you can skip this step. If not, complete the following steps.
    1. Go to **Setup**, in the QuickFind box, enter **Custom Settings**.
    2. Click **T**, find **Trigger Setup** and click **Manage**.
    3. Click **Contract.EnableStateModel** and select the check box **Trigger On**.
    4. Click **Save**.
2. Create the necessary **Contract Status** picklist values. See [Creating Contract Status Picklist Values](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_cme_winter__23.htm&release=264.0.0&type=5 "You probably have these picklist values already added, but verify the contract status picklist values using this procedure.").
    
    The **Contract.Status** field drives the Contract State Model. You can configure picklist values in the **Contract.Status** field. Three values—**Default**, **In Approval Process**, and **Activated**—are included by default.
3. Go to the Vlocity State Models tab.
    
    ![Example list of state model screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/statemodel.png)
4. Click the Contract State Model record.
5. Click the Related tab.
6. In the Vlocity State Model Version list, next to the Vlocity State Model Version Name, click the dropdown menu and click **Edit**.
    
    ![State model version 1 example screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/statemodelversionnumber.png)
7. Update the State Model version **Start Date/Time** and **End Date/Time**.
8. Click **Save**.
9. Click the Contract State Model version that you just enabled.
10. Review the **Vlocity State Transition** related list to ensure that all of the state transitions appear.
    
    If you try to update a contract status from one state to another, and the status is not defined in the Vlocity State Transition related list, you will receive an error message.
11. Go to the Vlocity Actions tab to ensure that the appropriate Actions were created.
12. Go to the Vlocity Omniscript tab to activate the following Omniscripts:
    
    - Contract Renew
    - Terminate Contract
13. Go to the Vlocity Data Mapper tab to verify that the following interfaces were created:
    
    - ExtractContractLine
    - GetContract
    - InactiveSelectedContractItems
    - Terminate Contract
    - UpdateContract
    - UpdateContractAndLine
    
    The Omniscripts you activated in the previous step use these Data Mapper bundles.
14. Configure the contract approval process. See [Configuring the Contract Approval Process](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_contract_approval_process_376745.htm&release=264.0.0&type=5 "When configuring the Vlocity Contract State Model, you must configure the Field Update Action in both the Final Approval Actions and the Final Rejection Actions. Then, the contract status will reflect the settings when the contract is approved or rejected.").
    
    You must configure the Field Update Action in both the Final Approval Actions and the Final Rejection Actions. Then, the contract status will reflect the settings when the contract is approved or rejected.
15. Configure the custom settings for the contract status. See [Configuring Contract Status Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_contract_status_custom_settings_376789.htm&release=264.0.0&type=5 "When configuring the Vlocity Contract State Model, you must configure the custom settings for the contract status.").
16. Go to the Contract tab, and try the different actions.