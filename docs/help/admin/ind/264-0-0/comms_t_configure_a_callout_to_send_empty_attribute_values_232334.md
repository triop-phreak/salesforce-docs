---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13132b1b8f977e69c3d03ee3ae996d52a142eb4b9414738f305f6856850390a6
title: Configure a Callout to Send Empty Attribute Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_a_callout_to_send_empty_attribute_values_232334.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_callout_to_send_empty_attribute_values_232334.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53f269cba85dafb2aa3102fcc383f8cc52ca9d56bdcc040b577dafaf00f6feab
description: By default, if an attribute value is empty, then Order Management doesn't send the attribute at all in a callout. It's as if it didn't exist. You can configure a callout to send along attributes and their values, even if those values are empty.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure a Callout to Send Empty Attribute Values

By default, if an attribute value is empty, then Order Management doesn't send the attribute at all in a callout. It's as if it didn't exist. You can configure a callout to send along attributes and their values, even if those values are empty.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This feature was introduced in Spring '21. If you're using a version older than that, then empty attribute values aren't passed.

To configure a callout to send empty attribute values, follow these steps:

1. If you're creating a new callout, then move on to step two.
    
    Otherwise, in the Details section of the Orchestration Item Definition window for an existing callout, click the pencil icon to the right of **Callout Parameters**.
    
    ![The Orchestration Item Definition page, with Callout Parameters highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__orch__choose__callout__param.png)
2. From the Callout Parameters window, click **Send Empty Values**, then click the arrow to move "Send Empty Values" from the **Available** box to the **Chosen** box.
    
    ![The Callout Parameters box, with Send Empty Values highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_callout_param_box.png)
3. Click **Save** to save your change. The Orchestration Item Definition window shows that the item is configured to send empty attribute values.
    
    ![The Orchestration Item Definition window, with Callout Parameters highlighted, showing "Send Empty Values."](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_callout_param_done.png)

Orchestration items based on that definition will pass on all attributes, even if the attribute values are empty.