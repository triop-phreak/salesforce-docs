---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 879384f0260862f5274e77cd33d5d0f0f828eeb2f1de8997d01cc4516a16ff6c
title: Omnistudio Installation and Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_release_summary_for_installation_and_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1529a2cb9a0f40cdebc1234cdba1290857a8d03796d9246d3ea559279a8a9b64
description: Install or upgrade Omnistudio in your org with the Omnistudio Foundation package. Your tasks include pre-requisite steps, package installation, and post-install or post-upgrade tasks. If your org isn't automatically updated or if you need to install Omnistudio, contact Salesforce Customer Support for the package installation link.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Installation and Upgrade

Install or upgrade Omnistudio in your org with the Omnistudio Foundation package. Your tasks include pre-requisite steps, package installation, and post-install or post-upgrade tasks. If your org isn't automatically updated or if you need to install Omnistudio, contact Salesforce Customer Support for the package installation link.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_important.png)

Important

If your org uses the Omnistudio managed package, use this information to install or upgrade it. If you're new to Omnistudio, don't install a package. Use the Omnistudio standard designer and standard runtime, which require the Omnistudio permission set license and a permission set. See [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_mp.htm&release=264.0.0&type=5 "Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.").

Before you install Omnistudio for the first time, complete the steps in [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&release=264.0.0&type=5 "Before you can install an Omnistudio package into an org that doesn't already have an Omnistudio package, you must prepare your browser and your Salesforce org. If you're upgrading Omnistudio, you can skip this task.").

When you’re ready to install or upgrade the Omnistudio package, contact Salesforce Customer Support for the installation link. To find out what each patch fixes, see [Omnistudio Releases](https://help.salesforce.com/s/articleView?id=000394906&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note

Salesforce delivers new features three times per year (during the seasonal releases: Spring, Summer, and Winter) via automatic upgrades. After you install Omnistudio Spring ‘24 or later, your org receives future upgrades automatically, both major and patch releases.

If your production and sandbox orgs are on Winter '24 when Spring '24 releases, those orgs automatically upgrade to Spring '24.

- **[Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&release=264.0.0&type=5)**  
    Before you can install an Omnistudio package into an org that doesn't already have an Omnistudio package, you must prepare your browser and your Salesforce org. If you're upgrading Omnistudio, you can skip this task.
- **[Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&release=264.0.0&type=5)**  
    If your org uses the Omnistudio managed package, install or upgrade it in your Salesforce org. If your org isn’t automatically upgraded, use these procedures to upgrade Omnistudio.
- **[Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_mp.htm&release=264.0.0&type=5)**  
    Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.
- **[Omnistudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&release=264.0.0&type=5)**  
    Enable settings applicable to the entire Omnistudio product suite from the Omnistudio Settings page in your org's Setup. For example, enable Omnistudio metadata API support from the **Omnistudio Metadata** setting.
- **[OmniStudio-First Side-by-Side Package Installation Results](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_first_side_by_side_package_installation_results.htm&release=264.0.0&type=5)**  
    If both OmniStudio Standard and Salesforce Industries packages are installed in that order, both OmniStudio Standard and OmniStudio for Vlocity features are accessible, with a few exceptions.