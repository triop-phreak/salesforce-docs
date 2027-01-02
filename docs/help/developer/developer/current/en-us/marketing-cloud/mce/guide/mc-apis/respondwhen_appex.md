---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a00b6b9e8465b5abb13da769cf9bb408fad8b383e3e84248affbe8c5fa49c47
title: RespondWhen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/respondwhen_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f6edee1f87bbccc9e99de53254cd4b2b9815b136ebc6cba3310e28b58e17c1f
products:
  - Marketing Cloud Engagement
---
# RespondWhen

Sends response via email or HTTP post for asynchronous call. Can send to separate URLs for different actions as necessary.

### Properties

| Name                     | Data Type                     | Description                                                                           |
| ------------------------ | ----------------------------- | ------------------------------------------------------------------------------------- |
| `Always`                 | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Indicates a response is always sent.                                                  |
| `Never`                  | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Specifies that a response is never sent for an asynchronous process.                  |
| `OnCallComplete`         | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Specifies that a response is sent when an asynchronous call is complete.              |
| `OnConversationComplete` | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Specifies that a response is sent when an asynchronous conversation is complete.      |
| `OnConversationError`    | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Specifies that a response is sent when an asynchronous conversation returns an error. |
| `OnError`                | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) | Specifies that a response is sent when an asynchronous process returns an error.      |
