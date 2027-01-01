---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d861aeeff757fb43ab136756f13500c8aa993bbcb005bdd49bb8acd624e12b3
title: Set Up Swarming User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/set_up_perms_swarming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.set_up_perms_swarming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7715df65c225d61100c57628a689c1eedabbdef112281534ed753e3fa2d2d8e4
description: Give users the permissions that they need to swarm on a record in Lightning Experience. Assign the Slack Service User permission set, which includes access to swarming in Slack, or create a permission set with the required permissions.
products:
  - Service Cloud
release: "264"
---
# Set Up Swarming User Permissions

Give users the permissions that they need to swarm on a record in Lightning Experience. Assign the Slack Service User permission set, which includes access to swarming in Slack, or create a permission set with the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you create a custom permission set or use an existing one, make sure that the assigned users have Flow User and Service Cloud User licenses. To configure user permissions for swarming in Slack, see Set Up Service Cloud for Slack User Permissions

1. Give users access to the Swarm Members and Swarms objects at the profile level.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the user profile you want to give access to swarming objects.
    3. Click **Edit**.
    4. Under Standard Object Permissions, enable the level of access for the Swarms and Swarm Members objects that you want to assign the user profile. You can grant Read, Create, Edit, and Delete permissions.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note Users need read access to see a case’s related Swarms and Swarm Member records. Anyone creating Swarms or Swarm Members needs create, read, and edit permission.
    5. Repeat for other user profiles as needed.
2. Assign users the Slack Service User permission set or the permission set that you created. .
    1. From Setup, in the Quick Find box, enter Permission Sets, then select **Permission Sets**.
    2. Select the **Slack Service User** permission set or the one that you created.
    3. Select **Manage Assignments**.
    4. Click **Add Assignments** and assign the permission set to user profiles that use the Service Cloud for Slack app.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
        
        Tip To easily sort users by profile, select Create New View and set the filter criteria to Profile equals the Swarming user profile.
    5. Click **Assign**.