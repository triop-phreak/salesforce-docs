---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65bf16e18c72f17022b0f16e1c4020f5bbc07e027cff078fdfb43041def61aa
title: Additional Global Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_additional_global_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_additional_global_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed7a45d6e46cb21f4172921e7c80d9e9f38df9fac35ec56062a20b69c9eb84dc
description: Learn how to set up and use more global actions for cart tab changes in Industries CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This setup enables users to add new buttons to the carts for specific actions as per their business requirements.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Additional Global Actions

Learn how to set up and use more global actions for cart tab changes in Industries CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This setup enables users to add new buttons to the carts for specific actions as per their business requirements.

Here's a sample JSON structure for adding custom buttons in the Industries CPQ cart.

`{   "contentCustomActions": [     {       "label": "Action 1",       "name": "tabAction1"     },     {        "label": "Action 2",       "name": "tabAction2"     }   ] }`

- The `contentCustomActions`array defines custom buttons for the Industries CPQ cart. Each object contains two properties.
- `label`specifies the display name of the action.
- `name` represents the unique name of the action to be monitored on the publish-subscribe messaging.