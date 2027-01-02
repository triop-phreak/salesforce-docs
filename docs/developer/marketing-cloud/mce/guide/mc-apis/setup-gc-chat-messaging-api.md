---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 851776f50c076c1af620397fb313b6238a7a08e64798e881a8136efdd8d4d313
title: Set Up Your GroupConnect Chat Messaging API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/setup-gc-chat-messaging-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/setup-gc-chat-messaging-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 307564d6da470e81f1fda0d13cb08fd679a59f1a9fa64d5dbc3363f5ccae27ca
products:
  - Marketing Cloud Engagement
---
# Set Up Your GroupConnect Chat Messaging API

## Prerequisites

Your account must be provisioned for GroupConnect before you can use the GroupConnect Chat Messaging API.

Follow these steps to set up the GroupConnect Chat Messaging API in your account.

1.  [Create an API integration](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/install-packages.md).

2.  [Get an API integration key](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/api-integration.md).

3.  For the installed packages scope, [provide these permissions](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/data-access-permissions.md).

    - Channels

      - OTT

        - Read
        - Send

    - Provisioning

      - OTT Channels

        - Read
        - Update

4.  Register new Facebook pages or LINE channels by using the Chat Messaging API. Use the [POST /ott/v1/registration](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/OTTregisterProperty.md) endpoint. Skip this step if you've already registered channels and pages.

5.  Send outbound messages to Facebook Messenger and LINE via Chat Messaging API. Use the POST /ott/v1/send endpoint.

## See Also

- _Salesforce Help_: [Get Started with GroupConnect](https://help.salesforce.com/articleView?id=mktg.mc_gc_getting_started_with_groupconnect.htm)
