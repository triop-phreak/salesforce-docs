---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60f3d570a9bc699077808e6744215281a667b8eee6a41b54177fae97d33abfc7
title: Set Up an Experience Site for Self-Service Virtual Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_self_service_set_up_an_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_self_service_set_up_an_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6938e378c87df96ad9c3a919fe64f3c4c3c186ba5fc54d182711c0f02d7de330
description: Create an Experience Cloud site with self-service appointment and video visit capabilities so that your customers can self-schedule their video appointments.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up an Experience Site for Self-Service Virtual Calls

Create an Experience Cloud site with self-service appointment and video visit capabilities so that your customers can self-schedule their video appointments.

Digital Experiences must be enabled to complete these steps.

1. From Setup, under **Digital Experiences**, click **All Sites**.
2. Click **Builder** next to an existing site or click **New** to create a site.
    1. Select a template and click **Get Started**.
    2. Enter the **Name**.
    3. Enter the **URL**.
    4. Click **Create**.
    5. Click **Builder**.
3. In the Builder navigation bar, click the dropdown next to the page name.
4. Click **New Page**.
    
    Use a **Standard** page with **Flexible Layout** and create four pages with these attributes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Page Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>URL</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Page Access</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Schedule Appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">/schedule-appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">Schedule_Appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">Public</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Video Visits</td><td class="slds-cell-wrap" style="vertical-align:top;">/videoCall</td><td class="slds-cell-wrap" style="vertical-align:top;">VideoCall</td><td class="slds-cell-wrap" style="vertical-align:top;">Public</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-video_call-264-0-0-production-enus/ca02253d-ed2f-4839-9df4-161a9783eab5/images/icon_note.png)
    
    Note The Builder appends the API name you enter with `__c` so that your API names use the appropriate format. For example, if you enter Schedule\_Appointment, the API name for the page is `Schedule_Appointment__c`.
5. Add the **OmniScript** component to the Schedule Appointment page and configure as shown in the tables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Schedule Appointment OmniScript</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">healthCloudIAM</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SubType</td><td class="slds-cell-wrap" style="vertical-align:top;">selfService</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Theme</td><td class="slds-cell-wrap" style="vertical-align:top;">lightning</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Display</td><td class="slds-cell-wrap" style="vertical-align:top;">Display OmniScript on page</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Button Variant</td><td class="slds-cell-wrap" style="vertical-align:top;">brand</td></tr></tbody></table>

1. On the Video Visit page, add the **Video Call** component.
2. **Publish** the Experience site.
3. Navigate to the Administration Workspace and add profiles and permission sets.
    1. In Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Select **Workspaces** next to the patient’s Experience site.
    3. Click the Administration tile.
    4. Click **Members**.
    5. Add the System Administrator profiles to the **Selected Profiles**.
    6. Add the Health Cloud Admin, Health Cloud Permission Set License, and Health Cloud Standard permission sets to the **Selected Permission Sets**.
    7. **Save** your work.
4. On the Administration panel, click **Settings** and **Activate** the Experience site.