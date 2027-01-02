---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e199b8eaf8e7e3475e4043447c10fb89fbb4d48df3d9020b2e48c0ffae97e4cc
title: Load Files for Custom Chat Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-custom-events.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-custom-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d656269096751413eb2783eb3593db824de481e0fc9170dab624a0824f5f451
products:
  - Service Cloud
---



# Load Files for Custom Chat Events

Load your own JavaScript and CSS files into Embedded Chat to handle and style custom chat events. Your scripts and styles are loaded only after the agent accepts the chat request.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


Upload your files as Static Resources with the cache control set to public. Assign names that are easy to remember and with no spaces. You will reference them by static resource name in Embedded Chat.

## Load a JavaScript File

`embedded_svc.settings.externalScripts = ["...", “...”]`

Specify your resources using the static resource name, not the file name itself. For example, if you upload CustomEvent.js and give it the name CustomEvent, enter `CustomEvent`.

## Load a CSS File

`embedded_svc.settings.externalStyles = ["...", “...”]`

Specify your resources using the static resource name, not the file name itself. For example, if you upload CustomEvent.css and give it the name CustomEventCSS, enter `CustomEventCSS`.

