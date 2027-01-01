---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f57d4cccdf77ddd2c1b72ff5b006a063de08cfd90feacdd1d66fd1a8f0804f7
title: Enabling or Disabling Contract Redlining at the Org Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_enabling_or_disabling_contract_redlining_at_the_org_level_369167.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_enabling_or_disabling_contract_redlining_at_the_org_level_369167.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e8e09149c91d5360b9bcdd914e27c7e6523b6471ed3d57fbe934a48534f465b
description: To enable contract redlining, the Contract Management Configuration custom setting, TrackContractRedlines must have the Setup Value Yes. If this custom setting is No, contract redlining is disabled for the entire org.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Enabling or Disabling Contract Redlining at the Org Level

To enable contract redlining, the Contract Management Configuration custom setting, TrackContractRedlines must have the **Setup Value** Yes. If this custom setting is No, contract redlining is disabled for the entire org.

Attention

CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.

To enable or disable contract redlining at the org level:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
    
    ![Contract Management Configuration Setup in Custom Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_contract_management.jpg)
3. Next to Contract Management Configuration Setup, click **Manage**.
    
    ![Settings on the Contract Management Configuration Setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_contract_management_1.jpg)
4. Next to TrackContractRedlines, click **Edit**.
    
    ![The Contract Management Configuration Setup Edit page for the TrackContractRedlines setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/enable_or_disable_contract.jpg)
5. To enable contract redlining, in **Setup Value**, enter Yes.
6. To disable contract redlining, in **Setup Value**, enter No.
7. Click **Save**.