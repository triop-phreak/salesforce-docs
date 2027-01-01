---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6358c0e5db6a42df4adb54f1680a5612df34fbeed0f5841307f79b13160f7d30
title: Update Sharing Settings for Object State Definition in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_update_sharing_settings_for_object_state_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_sharing_settings_for_object_state_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c298165f597b2ac67037b85185a0c338653eb3fb8b4112b1cab8ce1722b1c7e
description: To make the Object State Definition records created by a user, accessible to all the users within an org, you need to update the sharing settings.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Update Sharing Settings for Object State Definition in Salesforce Contracts

To make the Object State Definition records created by a user, accessible to all the users within an org, you need to update the sharing settings.

1. From Setup, in the Quick Find box, enter sharing.
2. Click **Sharing Settings**.
3. Click **Edit**.
4. Provide these access to your Object State Definition:
    
      
    | Object | Default Internal Access | Default External Access (if needed) |
    | --- | --- | --- |
    | Object State Definition | Public Read Only | Public Read Only |
5. Save your changes.