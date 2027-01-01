---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f284bf39516141ac4fcb616d0d56f4e90259d82f8bff70d273529f851859af
title: Setting includeineligible
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_setting_includeineligible_652018.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_setting_includeineligible_652018.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a1b4334854a9bfd02a4aa733e1b5fba3336efe5d4f62a04566cf9d025983dd6
description: The includeineligible custom setting controls the eligibility implementation and indicates whether to return all items or only qualified items. The includeineligible custom setting is automatically installed with the ​Salesforce Industries Communications, Media, and Energy package. The default setting is false. If the org does not include includeineligible, the behavior is as if the setting were false.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Setting includeineligible

The includeineligible custom setting controls the eligibility implementation and indicates whether to return all items or only qualified items. The includeineligible custom setting is automatically installed with the ​Salesforce Industries Communications, Media, and Energy package. The default setting is false. If the org does not include includeineligible, the behavior is as if the setting were false.

To set the includeineligible setting:

1. From Setup, click **Develop**, and then click **Custom Settings**.
2. To the left of CPQ Configuration Setup, click **Manage**.
3. To the left of includeineligible, click **Edit**.
4. In the **Setup Value** field, enter true or false.