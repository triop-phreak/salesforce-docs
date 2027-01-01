---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a523b67781f0ef6b64d3ab31a623b85e4a332e919d1b436241175999dc15c534
title: Running an Omniscript in Horizontal Mode (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_running_an_omniscript_in_horizontal_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_running_an_omniscript_in_horizontal_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c5675d0c65ec21474f22767ef4c69263eca7a9a85dde6ab53911f31b8fff1a
description: For the managed package runtime, scripts run in Horizontal Mode display an interactive sidebar.
products:
  - Omnistudio
release: "264"
---
# Running an Omniscript in Horizontal Mode (Managed Package)

For the managed package runtime, scripts run in Horizontal Mode display an interactive sidebar.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The sidebar shows the status of each step and allows users to navigate the script by clicking on the step in the sidebar:

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_omniscript_createorder.png)

Step status icons:

- Completed—step is complete with no validation errors.
- Error—the step has validation errors.
- Active—current step.
- Pristine—the user has not navigated to step yet.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_omniscript_steps.png)

Users can always navigate to a previous step. To enable users to navigate to a future step, ensure there are no actions between steps. Users cannot navigate to a future step if the current step has validation errors - they must resolve all validation errors to be able to continue.

Click **How to launch an activated script** to get the specific URL syntax for launching your Omniscript in Horizontal Mode.