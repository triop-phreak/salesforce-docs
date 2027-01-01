---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2665b80485724b1799e541ed2e063be05262768de2ad94f249463b0e27d917c
title: Create a Sharing Rule for an Omnistudio Guest User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_assign_an_omnistudio_permission_set_to_digital_experience_guest_users_7611_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_assign_an_omnistudio_permission_set_to_digital_experience_guest_users_7611_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74be728128424829571b4cd9ba3d1e663bb479566a65cfab78c05f5cf2bac677
description: Create sharing rules that allow anonymous users access to Omnistudio content on Digital Experience sites.
products:
  - Omnistudio
release: "264"
---
# Create a Sharing Rule for an Omnistudio Guest User

Create sharing rules that allow anonymous users access to Omnistudio content on Digital Experience sites.

1. From Setup, enter Sharing in the Quick Find box, and select **Sharing Settings**.
2. Find the section Omni Process Sharing Rules on the page, and click **New**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
    
    Important Child objects inherit sharing rules automatically.
3. Configure the sharing rule as follows:
    1. In Label, enter a label such as Omnistudio Guest User Rule. By default, the Rule Name is the same as the Label.
    2. Enter a description.
    3. In the next step, select **Guest user access, based on criteria**.
    4. In the next step, from the Field dropdown, select **Active**. Set the operator to **equals** and enter true in the Value field.
4. Repeat these steps for each Omnistudio object that you want to share with guest users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note You may have to log out and log back in to make sure the changes have taken effect.