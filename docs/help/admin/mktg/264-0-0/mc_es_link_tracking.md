---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed005e841b920a8295d9b6c57a9c548b35ea05bf29c03c45b65bc41b69fc618b
title: Link Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_link_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_link_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 933ce657e0a861c726f91ce5c1e9b252c77fffb622f35211b234b02b682bd148
description: For link tracking in Email Studio, Marketing Cloud Engagement uses link redirection before sending recipients to a destination link.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Link Tracking

For link tracking in Email Studio, Marketing Cloud Engagement uses link redirection before sending recipients to a destination link.

By default, Email Studio tracks all the links in text emails, and these tracked links don't have a link name in reports. To turn off link tracking in text emails, contact Salesforce Customer Support.

Link tracking features include:

- The option to change the link after sending the email (for example, for a mistyped URL or updated link)
- Consumer and link tracking for each message
- Branded links (for example, click.example.com)

## Link Wrapping During Send

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Link tracking doesn't work with VML code and must be wrapped in standard tags to pick up clicks.

Link wrapping converts email content links so that they’re unique to a subscriber, which enables Engagement to track clicks for these links.

1. The system scans message content for link tags.
    - ```
        <a href="https://salesforce.com" alias="Salesforce Link" conversion="true">Salesforce</a> 
        ```
        
        Link attributes such as alias and conversion are used to control how Engagement wraps the links. They’re removed, so they aren’t present in the message received.
    - ```
        <a href="https://salesforce.com">Salesforce</a>
        ```
        
        To facilitate tracking, a unique identifier is generated, which Engagement associates with the subscriber, job, and link.
    - Example ID: 95ee94c8e1e287fcaa41a7f714c4cf122bfac08cb6e8fcde2d8cbedee75200c4f1b1d1a48e7b54c80d4b4e2484c777ef
2. The original URL is replaced with a new one that routes to Engagement click processors, which contain the unique identifier.
    - The URLs for the Engagement click processors are either the default values, such as cl.exct.net, or branded domains available through Sender Authentication Package.
3. The send service then replaces the link with one that's unique to the subscriber.
    - ```
        <a href="https://cl.exct.net/?qs=adfiodsfjoasdjfochvuasio">Salesforce</a>
        ```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note All links go to the root of the click domain with these exceptions:

- Subscription Center (%%subscription\_center\_url%%) - /subscription\_center.aspx
- Profile Center (%%profile\_center\_url%%) /profile\_center.aspx
- Unsubscribe Center (%%unsub\_center\_url%%) /unsub\_center.aspx

## Subscriber Inbox Link Redirection Initiated by Subscriber

1. After a subscriber clicks a link, their browser makes an HTTP GET request to the Engagement click server, which contains the unique identifier.
2. The Engagement click server retrieves the applicable user information and logs that the link has been clicked. The retrieval can occur many times so that you can see when and how often each user opened the link. The click server responds to the browser with an HTTP redirect that contains the URL for the destination URL.
    - ```
        HTTP/1.1 302 Found Cache-Control: private Content-Type: text/html; charset=utf-8 Location: https://www.example.com Date: Mon, 13 Jun 2016 18:23:40 GMT Connection: close 
        ```
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
        
        Note To update the link after sending an email, use the Update Job Links option available in Tracking.
3. The browser displays the destination URL to the subscriber.

## Dynamic Links

Engagement supports dynamic links by using personalization strings or AMPscript. These links can use values from an attribute, data extension field, or variable to provide the dynamic data.

If the protocol and domain are included in the href value in the static message content, you can use personalization strings with attributes.

Example using personalization:

```
<a href="https://www.example.com/?campaign=%%CampaignCode%%%">My Link</a>
```

If the protocol and domain are coming from a dynamic source such as an attribute, data extension field, or variable, the RedirectTo AMPscript function is required so that it can be identified as a link.

Example using function:

```
%%[set @myvariable = concat('https://www.example.com/?campaign=', CampaignCode)]%%
    <a href="%%=RedirectTo(@myvariable)=%%">My Link</a>
   
```