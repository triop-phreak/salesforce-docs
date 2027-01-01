---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb5ee7d69635293503cef1a4b82969efe2edfe76614b6697e1b1902207048e6a
title: Activating Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_activating_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_activating_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 288dee8751cc38a6340ad6e6b23e35b892abca0d7671f47f023d09a20f269b3b
description: For the managed package runtime, to activate a script for production deployment, edit the script and, in the Script Configuration section, click Activate Version.
products:
  - Omnistudio
release: "264"
---
# Activating Omniscripts (Managed Package)

For the managed package runtime, to activate a script for production deployment, edit the script and, in the Script Configuration section, click **Activate Version**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You can activate an Omniscript from the Omniscript designer. After expanding the desired Omniscript Type to view the Omniscript, click the dropdown arrow to the right of the active column, and select **Activate**.

There can be only one active Omniscript per type, subtype, and language. Each active Omniscript must be assigned a unique subtype.

Inactive scripts can be run only in preview mode. After a script is activated, you can’t change it unless you deactivate it. To deactivate an Omniscript, click **Deactivate Version** in the Script Configuration section.