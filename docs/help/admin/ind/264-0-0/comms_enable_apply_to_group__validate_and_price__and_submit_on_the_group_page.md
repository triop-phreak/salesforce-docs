---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bd3067435ac61e4d0d65b7c30e469f0461051353842c01fbdb203b32e0c39bc
title: Enable Apply to Group, Validate and Price, and Submit on the Group Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_apply_to_group__validate_and_price__and_submit_on_the_group_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_apply_to_group__validate_and_price__and_submit_on_the_group_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1135a0fbe641d0791c5b4d01d6a329758cc7c9e700f44ba0478032f2c1e3dd52
description: You can enable the Apply to Group, Validate and Price, and Submit buttons on the group page. This saves time and steps by eliminating the need to click these buttons separately for each group in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Apply to Group, Validate and Price, and Submit on the Group Page

You can enable the **Apply to Group**, **Validate and Price**, and **Submit** buttons on the group page. This saves time and steps by eliminating the need to click these buttons separately for each group in the cart.

To enable the **Apply to Group**, **Validate and Price**, and **Submit** buttons on the group page:

1. Go to Setup.
2. In the Quick Find field, enter Custom Settings.
3. Click **Custom Settings**.
4. Click the letter **C** in the index across the top.
5. To the left of **CPQ Configuration Settings**, click **Manage**.
6. Click the letter **E** in the index across the top.
7. If you don't see **EnableMultiSiteBulkAction** in the list:
    
    - Click **New**.
    - In the **Name** field, type EnableMultiSiteBulkAction.
    - In the **Setup Value** field, type true.
8. If you do see **EnableMultiSiteBulkAction** in the list:
    
    - To the left of **EnableMultiSiteBulkAction**, click **Edit**.
    - Make sure the **Setup Value** field is set to true.
9. Click **Save**.