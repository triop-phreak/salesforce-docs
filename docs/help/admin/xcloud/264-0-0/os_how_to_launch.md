---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65d7a5ad68b366d5d18e302c00cf430cecc97dcea2ed8cc03a1ec9feb59873c
title: How to Launch (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_how_to_launch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_how_to_launch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84de39839ebaba8514fdf2a67b49f65af42320622f0e32a0428f3688333cca40
description: "For the managed package runtime, make an active Omniscript available for launch in one of four ways: as a standalone Lightning web component in a Lightning page, as an embedded link in another LWC, as a URL, or using an Aura wrapper."
products:
  - Omnistudio
release: "264"
---
# How to Launch (Managed Package)

For the managed package runtime, make an active Omniscript available for launch in one of four ways: as a standalone Lightning web component in a Lightning page, as an embedded link in another LWC, as a URL, or using an Aura wrapper.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Standalone

The Omniscript is compiled and deployed as a standalone Lightning web component. Open a Lightning page in the Lightning App Builder, find the LWC for the Omniscript in the Custom Components section, and drag it onto the page.

## Embedded

You can embed the component into any Aura or LWC component using the component tag. The component attribute `prefill` accepts a String or JavaScript object. Use `prefill` to specify input for the Omniscript, such as context ID or an Omnistudio Data Mapper that populates the Omniscript.

Examples

```
<c-type--sub-type-english prefill={prefill} layout="lightning"></c-type--sub-type-english>
```

```
<c-type--sub-type-english prefill='\{"ContextId":"abc","otherParam":"FAQ"}' layout="newport"></c-type--sub-type-english>
```

## URL

Lightning URL Example

```
https://my_org.force.com/lightning/cmp/my_org__vlocityLWCOmniWrapper​?c__target=my_org:typeSubTypeEnglish&c__layout=lightning&c__tabIcon=custom:custom18
```

Newport URL Example

```
https://my_org.force.com/lightning/cmp/my_org__vlocityLWCOmniWrapper​?c__target=my_org:typeSubTypeEnglish&c__layout=newport&c__tabIcon=custom:custom18
```

## Aura Wrapper

The Omniscript can be launched using a prebuilt Aura component. You can pass additional parameters into the Omniscript.

Example

```
this[NavigationMixin.Navigate]({
    type: 'standard__component',
    attributes: {
        componentName: 'my_org__vlocityLWCOmniWrapper'
    },
    state: {
        c__target: 'c:testSubTypeEnglish',
        c__layout: 'lightning', // or 'newport'
        c__tabIcon: 'custom:custom18'
    }
})
```