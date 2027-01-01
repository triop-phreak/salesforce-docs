---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf807e7e96b77617a076aa150b171e0cdbc1a03e3c33d541292a8d94881165a
title: Setting an Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_setting_an_implementation_658086.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_setting_an_implementation_658086.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc2cabe5735dd3a569ba523fe57d5d2e21250f5d379ac10257fb6f703ac0b71
description: Your Vlocity package comes set with the default implementations. You can change an interface implementation setting to another provided implementation or to an implementation that you create. You only need to set the implementation once.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Setting an Implementation

Your Vlocity package comes set with the default implementations. You can change an interface implementation setting to another provided implementation or to an implementation that you create. You only need to set the implementation once.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Except for implementations of the VlocityOpenInterface, only one implementation can be active for each interface in an org.

To set an implementation:

1. Go to the Interface Implementations tab.
2. From the **View** picklist, select **All**.
3. Click **Go**.
4. Click the name of the interface that corresponds to the implementation you’re setting.
    
    For example, if you’re setting an availability implementation, click **ProductAvailabilityInterface**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You must click the interface name link, not the **Edit** link next to the interface name link.
5. In the Interface Implementation Detail list, click the Edit link to the left of the appropriate implementation name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You must click the **Edit** link, not the interface name.
6. On the Interface Implementation Detail Edit page, select **Active**.
7. Click **Save**.