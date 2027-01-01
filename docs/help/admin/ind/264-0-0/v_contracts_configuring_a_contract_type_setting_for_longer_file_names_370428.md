---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b864b794f2486f532b80312352b1b3862d09a5a3b9bcf91cd85fa6fe36e60d9a
title: Configuring a Contract Type Setting for Longer File Names
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_a_contract_type_setting_for_longer_file_names_370428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_contract_type_setting_for_longer_file_names_370428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2a56c1f9343543f873d16dd2234da1f5abd3f0f4004901eb989a124479a7e0
description: If your generated file names could exceed 80 characters, you must create a custom formula field on the Contract Object and configure a new Contract Type Setting.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configuring a Contract Type Setting for Longer File Names

If your generated file names could exceed 80 characters, you must create a custom formula field on the Contract Object and configure a new Contract Type Setting.

The following steps assume that you are using the Default contract type that is available out of the box with the managed package

1. Go to the Contract Types tab.
    
    ![The Contract Types tab with the Default contract type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttypesdefault2.png)
2. Open the **Default** Contract Type and go to the Related sub-tab.
    
    ![The Related subtab of the Contract Types tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttypedefaultrelated.png)
3. On the **Contract Type Settings** page, click **New**.
    
    ![The New Contract Type Setting dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/contracttypesettinglargerfiles.png)
4. In the **Feature Name** box, type DocumentFileNameFormat.
5. In the **Setup Value** box, enter the file name format by typing in a string that contains argument to be substituted, for example {0}.
    
    The values for these arguments are derived from the API field name that is specified in the **Set Values Parameters** box.
6. In the **Contract Type** box, select **Default**.
7. In the **Set Value Parameters** box, specify the API field name that will replace the {0} parameter value. For example: Doc\_FileName\_c.
    
    This field is the API name of the custom formula field that you added.
8. Click **Save**.
    
    When a Contract Document is generated for contracts with the Default Type, the appropriate setting value will be used to generate the document file name.