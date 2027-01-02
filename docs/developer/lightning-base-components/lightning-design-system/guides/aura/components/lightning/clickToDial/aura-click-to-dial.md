---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ebcab048a59af2e5509ff64a1d479543d26c046a5b534d2f325408084157d0
title: Click To Dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/clickToDial/aura-click-to-dial.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-click-to-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96bef1cfe2e919bd2a07368c32f53337b4ab0632b00772b05be794cb7b45a10f
products:
  - Salesforce Platform
---

# Click To Dial

**`lightning:clickToDial`**

Renders a formatted phone number as click-to-dial enabled or disabled for Open CTI and Voice. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-click-to-dial`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-click-to-dial.html).

**For Use In**

Lightning Experience


**Example**





**Develop**


A `lightning:clickToDial` component respects any existing click-to-dial commands for computer-telephony integrations (CTI) with Salesforce, such as Open CTI and Voice.

To dial phone numbers in the component, you must first enable the phone system. After the phone system is enabled, when a user clicks on a phone number the component notifies the phone system that the number was clicked. Then, the component passes along any information that's required by the phone system to make an outbound call.

Here's an example of how you can use a `lightning:clickToDial` component. The first phone number doesn't have a recordId or any parameters. The second phone number has a recordId. The third phone number has a recordId and parameters.

```html
<aura:component>
  <lightning:clickToDial value="14155555551" />
  <lightning:clickToDial value="14155555552" recordId="5003000000D9duF" />
  <lightning:clickToDial
    value="14155555553"
    recordId="5003000000D8cuI"
    params="accountSid=xxx, sourceId=xxx, apiVersion=123"
  />
</aura:component>
```

## Open CTI Usage Considerations

The `lightning:clickToDial` component works in conjunction with the Open CTI for Lightning Experience API methods, `enableClickToDial`, `disableClickToDial`, and `onClickToDial`. For more information, see the [Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/). The component doesn't support iFrames, which means that it can’t be used in utilities, such as a phone utility, or Lightning Out apps that are hosted on iFrames.

To dial phone numbers using `lightning:clickToDial`, first enable the phone system with the Open CTI method `enableClickToDial`. To disable the phone system, use the Open CTI method `disableClickToDial`.

When a phone number is clicked, the `onClickToDial` listener that’s registered with the Open CTI method `onClickToDial` is invoked.

`lightning:clickToDial` can contain a recordId attribute. If you pass this attribute, the payload that’s passed to the Open CTI method `onClickToDial` contains the record information associated with this record ID. For example, record name and object type. If the recordId isn’t passed, no record information is provided to the `onClickToDial` handler.

A formatted phone number follows the North American format of 123 456 7890.



**Specifications**



