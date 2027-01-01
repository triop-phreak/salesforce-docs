---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6222ff8f222e603e477646ac060c3768b605954b2184f7cb941a54602fa6790
title: Build the Vlocity License ID Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_build_the_vlocity_license_id_flow_25024.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_build_the_vlocity_license_id_flow_25024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f2a3b828c0349dfd6419fbd0cc6ad0666663af8188a1952524c895852020a8c
description: In order to automatically assign Vlocity licenses to a user, you must configure a Flow and configure the license ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Build the Vlocity License ID Flow

In order to automatically assign Vlocity licenses to a user, you must configure a Flow and configure the license ID.

To build a Flow to assign the license ID:

1. From Setup, click **App Setup**, click **Create**, click **Workflows & Approvals**, and then click **Flows**.
2. Click **New Flow**. The Flow canvas is displayed.
3. Create two text variables: VarT\_PackageLicenseId to store the 18-character Globally Unique ID that identifies the package license, and VarT\_UserId to store the user ID, in which you pass the value through Process Builder.
4. Specify the following parameters:
    
    - **Unique Name**: VarT\_PackageLicenseId
    - **Data Type**: **Text**
    - **Input/Output Type**: **Input and Output**
    - **Default Value**: {!$GlobalConstant.EmptyString}
        
        ![The VarT\_PackageLicenseId configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_variabledialog_vartpackagelicenseid.png)
    
    - **Unique Name**: VarT\_UserId
    - **Data Type**: **Text**
    - **Input/Output Type**: **Input and Output**
    - **Default Value**: {!$GlobalConstant.EmptyString}
        
        ![The VarT\_UserId configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_variabledialogbox_vartuserid.png)
5. Use the Record Lookup element to get the Vlocity installed package ID: Drag a Record Lookup, enter the name Vlocity Installed Package License Id onto the canvas and map the fields according to these details:
    
    - **Name**: Vlocity Installed Package License Id
    - **Look Up (Object)**: **PackageLicense**
    - **Field**: **NamespacePrefix EQUALS vlocity\_{Package}** (Example: **vlocity\_cmt** for the Communications, Media, and Telecom package)
        
        ![Record Lookup configuration for Vlocity Installed Package License Id.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_recordlookup_vlocityinstalledpackage.png)
6. Assign the package license to the new user: Drag-and-drop a Record Create element onto the canvas, enter the name "Assign Package license to new user", and map the fields to the following parameters:
    
    - **Name**: Assign Package license to new user
    - **Create (Object)**: **UserPackageLicense**
    - **Field**: **PackageLicenseId {!VarT\_PackageLicenseId}**
    - **Field**: **UserId {!VarT\_UserId}**
        
        ![Record Create configuration for "Assign Package license to new user".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_recordcreate_assignpackagelicensetonewuser.png)
7. Connect the Record Lookup Vlocity Installed Package License Id to the Record Create "Assign Package license to the new user" element and mark the Record Lookup Vlocity Installed Package License Id element as the starting element. Activate this Flow.
    
    ![Record Lookup and Record Create are connected in the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_workflow_licenseid.png)