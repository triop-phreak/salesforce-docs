---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8efd58e532c0b9b5ea670c90eaf231ed16e9023272fbe9b96500d278fc1314df
title: Setting Attributes Inherited from an Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-tag-set-attr-intf.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-set-attr-intf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20eb29d026200832a78cc991eb32f4efa4042a374f20ac4b41b3329fa580583c
products:
  - Salesforce Platform
---

# Setting Attributes Inherited from an Interface

To set the value of an attribute inherited from an interface, redefine the attribute in the component and set its default value. Let’s look at an example with the c:myIntf interface.

```nolang
<!--c:myIntf-->
<aura:interface>
    <aura:attribute name="myBoolean" type="Boolean" default="true" />
</aura:interface>
```

This component implements the interface and sets `myBoolean` to `false`.


```nolang
<!--c:myIntfImpl-->
<aura:component implements="c:myIntf">
    <aura:attribute name="myBoolean" type="Boolean" default="false" />

    <p>myBoolean: {!v.myBoolean}</p>
</aura:component>
```

