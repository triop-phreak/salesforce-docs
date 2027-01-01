---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c863ca68b7d9aed2eddd8989e9630bc336cbfd0bc3a6141d810c35dcba46505a
title: Configure Access to Contract Documents for Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configure_access_to_contract_documents_for_org_368888.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_access_to_contract_documents_for_org_368888.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a047b0f6c167e4dc3e9f4ef0fc7d9cd23fade37057387cb3f80833960682b08
description: The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for the entire org using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure Access to Contract Documents for Org

The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for the entire org using this procedure.

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Contract Document Access Control, click **Manage**.
    
    ![Manage button on the Contract Document Access Control window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_access_to_contract.jpg)
4. Click **Edit**.
    
    ![Contract Document Access Control edit window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdocumentaccesscontroledit.jpg)
5. Select the appropriate access.
    
    The possible values are:
    
    - **Edit Document**—users can edit contract document sections that are not marked restricted.
    - **Review Document**—users can accept or reject changes made in contract redlining. Anyone who has review document access can also edit the document.
        
        Attention
        
        CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.
    - **Full Document Access**—users can access and edit any part of the document, including sections marked restricted. They can also accept or reject redlines.
    - **No Access**—users cannot access any part of the document.
6. Click **Save**.