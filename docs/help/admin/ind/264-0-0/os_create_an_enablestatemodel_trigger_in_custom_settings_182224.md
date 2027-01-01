---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 924713981e0f6668faf0fca85fea5b6271cae19b01845dc584f52ed25677cd90
title: Create an EnableStateModel Trigger in Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_an_enablestatemodel_trigger_in_custom_settings_182224.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_an_enablestatemodel_trigger_in_custom_settings_182224.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4be22ab9095ad3144ac7b6f5dc9ca5ca9df6588f2fca604ae22f2c145073b55
description: "To create an EnableStateModel trigger for the Report_Card__c object:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an EnableStateModel Trigger in Custom Settings

To create an EnableStateModel trigger for the Report\_Card\_\_c object:

1. In Lightning Experience, click the gear icon. Select **Setup** from the menu.
2. In the Quick Find box, type custom settings, then click **Custom Settings**.
3. In the index across the top, click the letter **T**.
4. Next to **Trigger Setup**, click **Manage**.
5. Click **New**.
6. In the **Name** field, enter Report\_Card.EnableStateModel.
7. Check the **Trigger On** box and click **Save**.

[Create a Trigger for the Base Object](https://help.salesforce.com/s/articleView?id=ind.os_create_a_trigger_for_the_base_object_182263.htm&release=264.0.0&type=5 "The ReportCard trigger ensures that the Report_Card.EnableStateModel setting exists and is set to On, then invokes the processOnCreateActions method. You can rewrite it to work with a different base object.")