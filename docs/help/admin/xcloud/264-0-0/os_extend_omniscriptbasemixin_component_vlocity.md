---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fd610c4e26bb562d3bc6340b3f47f1491471afc31fbca91d6e9616702c96dd2
title: Extend the Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_extend_omniscriptbasemixin_component_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_extend_omniscriptbasemixin_component_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 314aee4e5e8a9676891eba765b090e172757350de97a3ee2c96f94ca51d5ea3f
description: For the managed package runtime, learn how a custom Lightning web component extends the OmniScriptBaseMixin component to wrap a Salesforce Lightning Element.
products:
  - Omnistudio
release: "264"
---
# Extend the Component (Managed Package)

For the managed package runtime, learn how a custom Lightning web component extends the OmniScriptBaseMixin component to wrap a Salesforce Lightning Element.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

In this code example, replace the **NS** variable in the code example with the namespace of the Vlocity package that you use.

```
import tmpl from './customLightningElement.html';
import { LightningElement } from 'lwc';
import { OmniscriptBaseMixin } from 'NS/omniscriptBaseMixin';

export default class customLightningElementWithMixin extends OmniscriptBaseMixin(LightningElement) {
    handleBlur(evt) {
        this.omniUpdateDataJson(evt.target.value);
    }

    render() {
        return tmpl;
    }
}
```