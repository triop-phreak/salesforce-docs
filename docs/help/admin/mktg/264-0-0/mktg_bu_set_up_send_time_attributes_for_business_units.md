---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c9de6269e4753f14421cdfe11872496d364bab98324047212adc0b7551916f
title: Set Up Send Time Attributes for Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_set_up_send_time_attributes_for_business_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_send_time_attributes_for_business_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4c331569f203f2f43fb5fb265fbe4345022bd00f24dd86742f14677234023f
description: Assign send time attributes to all business units or a single business unit.
products:
  - Marketing
release: "264"
---
# Set Up Send Time Attributes for Business Units

Assign send time attributes to all business units or a single business unit.

## Assign Send Time Attributes to All Business Units

1. From **Setup,** enter Business Unit in the Quick Find box, and then select **Channel Configuration**.
2. In **Send Time Attributes Assigned to All Business Units**, click **Assign**.
3. Select the checkbox next to each send time attribute you want to assign and click **Next**.
4. To confirm changes, click **Done**.

## Assign Send Time Attributes to a Business Unit

1. From **Setup,** enter Business Unit in the Quick Find box, and then select **Business Units**.
2. From the Business Units list page, select a business unit.
3. Select **Send Time Attributes**.
4. In **Send Time Attributes**, click **Assign**.
5. Select the checkbox next to each send time attribute you want to assign and click **Next**.
6. To confirm changes, click **Done**.

## Download Business-Unit Specific JSON File

Download the JSON schema file containing the JSON string of send time attributes.

1. From **Setup,** enter Business Unit in the Quick Find box, and then select **Business Units**.
2. From the Business Units list page, select a business unit.
3. Select **Send Time Attributes**.
4. Click **Download Schema**.
    
    Use a batch data transform to convert the JSON string into individual fields.

See Also

- _Salesforce Help:_ [Set Up Send Time Attributes](https://help.salesforce.com/s/articleView?id=mktg.um_set_up_send_time_attributes.htm&type=5&language=en_US)
- _Salesforce Help:_ [Flatten JSON data](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_flatten_json.htm&type=5&language=en_US)