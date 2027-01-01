---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8f38b475bb03ef402c6e7aa77e3b898b9ccbcd7a6de322abba3defd34037a79
title: Create a Permission Set for an Omnistudio Guest User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_omnistudio_permission_set_for_digital_experience_guest_users_7532_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_digital_experience_guest_users_7532_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f05becdbc95a22b2632caa124f5398cf6d236a46fdb2bd3bcd8123aa96a974da
description: Provision access for guest users who need to interact with public-facing Omnistudio components.
products:
  - Omnistudio
release: "264"
---
# Create a Permission Set for an Omnistudio Guest User

Provision access for guest users who need to interact with public-facing Omnistudio components.

1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
2. Next to the Omnistudio User permission set, click **Clone**.
3. For the Label, enter Omnistudio Guest User or any other label of your choice. By default the API Name is the same. Click **Save**.
4. Open the permission set you just created and click **Object Settings**.
5. Select the **Omni Processes** object from the list and select **Edit**.
6. In the Field Permissions section, select the **Read Access** checkbox in the top-most row of the table. This automatically selects all previously unchecked fields.
7. Save your changes.
8. Repeat these steps for the following objects:
    
    - Omni Process Compilations
    - Omni Process Elements
    - Omni UI Cards
9. Go back to the Object Settings page, select the **Omniscript Saved Sessions** object, and click **Edit**.
10. In the Object Permissions section, de-select these checkboxes:
    
    - Create
    - Edit
    - Delete
11. In the same section, select **View All Fields**.
12. Save your changes.