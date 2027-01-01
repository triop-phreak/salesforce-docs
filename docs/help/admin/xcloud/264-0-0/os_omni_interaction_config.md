---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43d62686cda9e992fcef76409df90dc5afcb61452a7a3545cf250016bd8380d
title: Configure Date and Time Settings in Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omni_interaction_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omni_interaction_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7ab1d22c3b23a5cf900004652c3a82665c68884026ded62a08845b42eea9389
description: Configure the default date format within Omnistudio Data Mappers.
products:
  - Omnistudio
release: "264"
---
# Configure Date and Time Settings in Data Mappers

Configure the default date format within Omnistudio Data Mappers.

In Omnistudio, a date, time, or datetime field’s input is processed by using a list of predefined formats. However, if you want Omnistudio to use the date/time format associated with a user's locale, use the UserLocaleDateTime Omni Interaction Configuration setting.

1. From Setup, enter Omni Interaction Configuration in the Quick Find box, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. For label and name, enter UserLocaleDateTime without space and without changing the case.
4. Enter true as the value.
5. Save your changes.

To test if the configuration works, find or create a user with a locale that uses the dd/mm/yyyy date format, for example, English (India). Then, create an Omniscript that uses a Data Mapper (Load or Extract) with a date input. Add a date in the dd/mm/yyyy format.

With the correct configuration, the Data Mapper receives the user's date, time, or datetime input as a string and parses it to a date, time, or datetime by verifying the user's locale settings.