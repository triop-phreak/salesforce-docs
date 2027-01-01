---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f60a0e8615355ff2bdabbbd368f946b7a980a4f4d1db7155b5c9a06490299f3
title: Object-Level Support for Slack Record Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_object_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_object_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42e720baa322f6858a9918d075fa030530660dc1f137b31e9aa3fb8743143535
description: Understand the supported and unsupported objects for Slack Record Layouts.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Object-Level Support for Slack Record Layouts

Understand the supported and unsupported objects for Slack Record Layouts.

## Support for Non-UI API Supported Objects (Task and Event)

Task and Event aren’t supported by the UI APIs for Create, Edit, View, Actions, or Quick Action Target.

## Support for Note

Note is supported by the UI APIs, but it has a polymorphic Parent field. Note isn’t present in Object Manager, so you can’t configure Page Layouts or Slack Record Layouts.

     
| Layout | Create | Edit | View | Actions | Quick Action Target |
| --- | --- | --- | --- | --- | --- |
| Page Layouts | No | No | No | No | Yes |
| Slack Record Layouts | No | No | No | No | Yes |

## Support for Custom or Standard Objects with Polymorphic Fields

This object must be supported by the UI APIs and have a polymorphic field that appears in Create or Edit modes.

     
| Layout | Create | Edit | View | Actions | Quick Action Target |
| --- | --- | --- | --- | --- | --- |
| Page Layouts | No | No | Yes | Yes | No |
| Slack Record Layouts | Yes | Yes | Yes | Yes | No |

## Support for Custom or Standard Objects without Polymorphic Field(s)

For more information, see [All UI API supported objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm).