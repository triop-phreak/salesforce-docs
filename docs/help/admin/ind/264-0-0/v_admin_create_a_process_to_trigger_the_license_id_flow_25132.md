---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f74cb561fc96f38bc668142e973c0f818fe814f9d3597595103cb4da716c536
title: Create a Process to Trigger the License ID Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_a_process_to_trigger_the_license_id_flow_25132.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_process_to_trigger_the_license_id_flow_25132.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ca1f15e2f8b82dd00b5725273c746f9e1b2e128aab88d8c18ef48d9e02a12f5
description: You can create a process to automatically assign licenses to users based on criteria such as profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Process to Trigger the License ID Flow

You can create a process to automatically assign licenses to users based on criteria such as profiles.

To create a process to trigger the license ID flow:

1. From Setup, click **App Setup**, **Create**, **Workflows & Approvals**, **Process Builder**.
2. Click **New**.
3. Give the process a name and click **Save**.
4. Add entry criteria.
    
    - Click **Add Object**.
    - Select **User object**.
    - For the entry criteria, select **only when a record is created**, as shown in the graphic below.
    - Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You must select **only when a record is created** to allow a scheduled action to be used.
5. Enter the criteria for when this process should trigger. This can be any criteria that meets your business requirements. Below is an example triggering off of a specific profile.
    
    ![In the Define Criteria for this Action Group configuration, the Criteria Name is Community User. Conditions Are Met is selected. The condition is \[User\].Profile, Equals, String, Geo Community. "All of the conditions are met (AND)" is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_definecriteriaforactiongroup.png)
6. Click **Set Schedule**, available under Scheduled actions. Set a time for scheduled actions to the following parameters:
    
    **0 Hours After \[User\].CreatedDate**
    
    ![Figure shows "0 Hours After \[User\].CreatedDate".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_settimeforactionstoexecute.png)
7. Add a time-based action into the process to assign the package license. Select **Action type Flows, Use Field Picker** to select the following parameters:
    
    - **Action Name**: **Auto Assign package license to New users**
    - **Set Flow Variables**: **Flow Variable**: **VarT\_UserId Reference \[User\].Id**
        
        ![Figure is explained in preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_launchflow_vart_userid.png)
8. Click **Save**.
    
    It will redirect you to Process canvas. Activate the Process when you are ready. The final Process should look similar to this:
    
    ![The Community User condition in the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_idflowprocess.png)