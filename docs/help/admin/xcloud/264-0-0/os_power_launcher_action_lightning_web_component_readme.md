---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb1c17b782593763963762796ef569d8a3d64d05e87e71efc7d9bc7b3d69006
title: Power Launcher Action Lightning Web Component ReadMe (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_power_launcher_action_lightning_web_component_readme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_power_launcher_action_lightning_web_component_readme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0306ac3b7b483ca0f64efbfa20601d1375f167aaec0aee3d517dc41a90233fd9
description: For the managed package runtime, this page contains the Power Launcher Action LWC ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# Power Launcher Action Lightning Web Component ReadMe (Managed Package)

For the managed package runtime, this page contains the Power Launcher Action LWC ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Summer '19 and Vlocity CME Fall '19

The _PowerLauncherAction Lightning Web Component_ displays Vlocity actions inside the PowerLauncher LWC and extends Action LWC.

## Available c-power-launcher-action Attributes

See available attributes from the _Action Lightning Web Component_.

## Example c-power-launcher Action Component

```
<c-power-launcher-action
      icon-extraclass="slds-m-right_small"
      state-action={item}
      context-id={recordId}
      disable-cache="true"
   ></c-power-launcher-action>
```

## Available Methods

Navigate()

Performs the click event on an action.