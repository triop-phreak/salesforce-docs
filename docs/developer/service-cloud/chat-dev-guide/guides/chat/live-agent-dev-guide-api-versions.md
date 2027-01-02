---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f8097cc468936da8391083f3e6bc3a4bedacc9fe515353cfbf1ad1cbb0b107f
title: API Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-dev-guide-api-versions.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-dev-guide-api-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1896ada301c1a670a16cc6d815f13c1b0e86dd20016f7e5a2f41a5a001cc9868
products:
  - Service Cloud
---

# API Versions

Different methods and parameters are available in different versions of Chat’s APIs. Before you begin developing with the Deployment API or the Pre-Chat API, make sure you’re using the correct API version number in your code.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Deployment API Versions

You can find out what version of the Deployment API your organization uses from the deployment code that’s generated after you create a deployment.

Summer ’13 and earlier releases support version 28.0 of the Deployment API. The URL for API version 28.0 looks like this: `https://MY_DOMAIN_NAME.my.salesforce-scrt.com/content/g/deployment.js`

Winter ’14 supports version 29.0 of the Deployment API. The URL for API version 29.0 contains the version number: `https://MY_DOMAIN_NAME.my.salesforce-scrt.com/content/g/js/29.0/deployment.js`

Where `MY_DOMAIN_NAME` is a variable.

**note:** To use new methods and parameters in your deployments, you must update the deployment code on each of your Web pages to use the URL for version 29.0 of the Deployment API.

## Pre-Chat Information API Versions

Winter ’14 supports version 29.0 of the Pre-Chat API. The URL for API version 29.0 contains the version number: `https://MY_DOMAIN_NAME.my.salesforce-scrt.com/content/g/js/29.0/prechat.js`

Where `MY_DOMAIN_NAME` is a variable.

You can find your organization’s hostname by looking in the deployment code that’s generated after you create a deployment.

