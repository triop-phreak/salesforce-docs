---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59b64a553a693271b197450748137532d3e5f9c319d42d8cba9de474795131cf
title: Adding a New Interface Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_adding_a_new_interface_implementation_658122.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_adding_a_new_interface_implementation_658122.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd34e31a674920b64e051552af724d5355e0dbaa681bacd697c33c859eed4832
description: After you have created a new implementation and associated Apex class, you can add that implementation to the appropriate interface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adding a New Interface Implementation

After you have created a new implementation and associated Apex class, you can add that implementation to the appropriate interface.

1. Go to the Interface Implementations tab.
2. From the **View** picklist, select **All**.
3. Click **Go**.
4. Click the name of the interface that corresponds to the implementation you’re setting.
    
    For example, if you’re setting an availability implementation, click **ProductAvailabilityInterface**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You must click the interface name link, not the **Edit** link next to the interface name link.
5. Click **New Interface Implementation Detail**.
6. On the New Interface Implementation Detail page, enter the following information:
    
    - **Available Implementation** is the name of the implementation. The implementation name must match the Apex class name.
    - Select **Active** to set the new implementation as the active implementation for this interface.
    - Select **Default** to set the new implementation as the default implementation for this interface.
    
    Salesforce recommends that the default implementations provided in the managed package remain the defaults. When an implementation is marked as the default, but the name is not the same as the default implementation in the managed package, that default is not executed.
7. Click **Save**.