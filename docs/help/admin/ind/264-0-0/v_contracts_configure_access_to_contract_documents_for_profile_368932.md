---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6142451b636941ab5ae017bf8c91aa72ffc899c9c7823bf9b992549605691d4c
title: Configure Access to Contract Documents for Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configure_access_to_contract_documents_for_profile_368932.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_access_to_contract_documents_for_profile_368932.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bdde8791473460328341eaac2f68da42aa3d28990dc2158acc2413814ab15ec
description: The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for profiles using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure Access to Contract Documents for Profile

The Contract Document Access Control custom setting indicates a user’s access to contract sections and contract redlining (redlining is a feature that is supported only for internal use at your company). You can configure the Contract Document Access Control custom setting for profiles using this procedure.

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Contract Document Access Control, click **Manage**.
    
    ![Manage button on the Contract Document Access Control window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_access_to_contract.jpg)
4. Click **New**.
    
    ![Contract document access control edit page to add new values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_contractdocumentaccesscontroledit_new.jpg)
5. From the **Location** picklist, select one of the following values:
    
    - **Profile**—sets access based on user profile types.
    - **User**—sets access for individual users.
6. Click the **Location Lookup** icon. ![Lookup icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_lookupicon.png)
7. Search for and select the appropriate profile or user.
8. Select the appropriate access.
    
    The possible values are:
    
    - **Edit Document**—users can edit contract document sections that are not marked restricted.
    - **Review Document**—users can accept or reject changes made in contract redlining. Anyone who has review document access can also edit the document.
    - **Full Document Access**—users can access and edit any part of the document, including sections marked restricted. They can also accept or reject redlines.
    - **No Access**—users cannot access any part of the document.
    
    If none of these options are set, the user has read-only access to contract documents.
9. Click **Save**.