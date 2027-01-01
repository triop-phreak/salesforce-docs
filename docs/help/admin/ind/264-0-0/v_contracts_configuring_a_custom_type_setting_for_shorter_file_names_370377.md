---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bcc6726fa58dd9e0380293dd25726642b2097d127ceb3ca5fb52774ceafa595
title: Configuring a Custom Type Setting for Shorter File Names
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_a_custom_type_setting_for_shorter_file_names_370377.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_custom_type_setting_for_shorter_file_names_370377.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32012e8196f4dcdb09ac160be95e9f7d61c78bd411ab9e7f30347059d84fd734
description: "If your generated file names will not exceed 80 characters, you must configure a new Contract Type Setting to set up a custom file name format. This example shows how to generate file names with the format <ContractNumber>_<ContractVersionName>.doc, for example: 1434242_Version_1.doc. In this case, the generated file name will never exceed 80 characters."
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configuring a Custom Type Setting for Shorter File Names

If your generated file names will not exceed 80 characters, you must configure a new Contract Type Setting to set up a custom file name format. This example shows how to generate file names with the format `<ContractNumber>_<ContractVersionName>.doc`, for example: `1434242_Version_1.doc`. In this case, the generated file name will never exceed 80 characters.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

This feature applies only if you generate contract documents on the Contract Details page, not if you generate contract documents through Omniscripts or custom Apex code.

The following steps assume that you are using the Default contract type that is available out of the box with the managed package:

1. Go to the Contract Types tab.
    
    ![The Contract Types tab with the Default contract type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttypesdefault2.png)
2. Open the **Default** Contract Type and go to the Related sub-tab.
    
    ![The Related subtab of the Contract Types tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttypedefaultrelated.png)
3. On the **Contract Type Settings** page, click **New**.
    
    ![The New Contract Type Setting dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/newcontracttypesetting.png)
4. In the **Feature Name** box, type DocumentFileNameFormat.
5. In the **Setup Value** box, enter the file name format by typing in a string that contains arguments to be substituted, for example {0}\_{1}.
    
    The values for these arguments are derived from the API field names that are specified in the **Set Values Parameters** box.
6. In the **Contract Type** box, select **Default**.
7. In the **Set Value Parameters** box, specify the API field names that will replace the {0} and {1} parameter values, separated by commas. For example: vlocity\_cmt\_\_ContractId\_\_r.ContractNumber,Name.
    
    These fields are derived from the Contract Document (ContractVersion) object.
8. Click **Save**.