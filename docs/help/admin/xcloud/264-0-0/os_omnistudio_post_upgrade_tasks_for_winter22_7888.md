---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eee73a185a89b168820469303c1adbe62fec0e8169082aea84a236c4e7d3791
title: Omnistudio Post-Upgrade Tasks for Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_post_upgrade_tasks_for_winter22_7888.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_post_upgrade_tasks_for_winter22_7888.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c10fa979ef2fd1f859a7b8fecd92b2e26eb97a301047574b09e384d6327e774
description: "This release requires only two post-upgrade tasks: edit the profile and the permission set for Digital Experience users."
products:
  - Omnistudio
release: "264"
---
# Omnistudio Post-Upgrade Tasks for Winter '22

This release requires only two post-upgrade tasks: edit the profile and the permission set for Digital Experience users.

1. Edit the profile for Digital Experience users:
    
    1. From Setup, enter Profile in the Quick Find box, then select **Profiles**.
    2. Next to the profile for Digital Experience (Community) users, click **Edit**.
    3. Scroll to the Standard Object Permissions section and check the boxes for **Read** access to these objects:
        
        - Omni Electronic Signature Templates
        - Omni Process Transient Data
    4. Scroll to the top of the page and click **Save**.
2. Edit the permission set for Digital Experience users:
    
    1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
    2. Click the name of the permission set for Digital Experience (Community) users.
    3. Click **System Permissions**, then click **Edit**.
    4. Check the **Enabled** box for the permission named **Grant users access to Industries Interaction Calculation features.**
    5. Click **Save**. When a prompt appears listing dependent permissions, click **Save** again.
3. If you are using DocuSign integration in Omnistudio, you must update your DocuSign security configuration to continue using DocuSign. See [Integrate DocuSign with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_docusign_with_omniscripts_23535.htm&type=5&language=en_US) .