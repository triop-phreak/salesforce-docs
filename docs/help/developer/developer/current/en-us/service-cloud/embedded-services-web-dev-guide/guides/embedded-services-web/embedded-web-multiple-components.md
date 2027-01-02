---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cb9786f26bc136c24296b9aab15eef5cdeddecef08d9c631fa9163cc51a0d5f
title: Create Multiple Components on a Web Page with Lightning Out
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/embedded-web-multiple-components.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-multiple-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d9a61bfa76bec1f3614abc9f8bb34812d0404ff5ab9dfdc6f2a45677db39b6
products:
  - Service Cloud
---



# Create Multiple Components on a Web Page with Lightning Out

Lightning Out allows you to create Salesforce components outside of the Salesforce domain.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


**note:** Embedded Service web components aren’t supported on the login page of Experience sites.

To create these components with Lightning Out on the same web page as an Embedded Service component, use `"embeddedService:sidebarApp"` as your application tag in your call to `$Lightning.use`.

In this code sample, we create a `` `HelloWorldComp` `` component in the body of the HTML document where an Embedded Service component is rendered.

## Component Code

```nolang
$Lightning.use(
    "embeddedService:sidebarApp",
    function () {
        $Lightning.createComponent(
            "c:HelloWorldComp",
            { … },
            document.body,
            function (cmp) {
                console.log("callback");
            }
        );
    },
    “communityEndpointUrl”,
    ...
);

```

