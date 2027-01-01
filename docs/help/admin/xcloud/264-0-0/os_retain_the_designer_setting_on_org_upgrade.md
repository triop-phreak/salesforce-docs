---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 948ebdf007b2aa539158dee552c73858b87d96fc88d9c5263c4e835300c6862f
title: Retain the Designer Setting on Org Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_retain_the_designer_setting_on_org_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_retain_the_designer_setting_on_org_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43490ca29109fad9396a387995a6af03aa8aa68ae2793025a0549b3eee64fad5
description: When you upgrade the package installation in your org, if you're using the standard runtime and package designer, the designer switches to standard designer after upgrade. To retain the designer of your choice, enable the RetainDesignerSettingOnUpgrade Omni Interaction Configuration.
products:
  - Omnistudio
release: "264"
---
# Retain the Designer Setting on Org Upgrade

When you upgrade the package installation in your org, if you're using the standard runtime and package designer, the designer switches to standard designer after upgrade. To retain the designer of your choice, enable the RetainDesignerSettingOnUpgrade Omni Interaction Configuration.

To set the RetainDesignerSettingOnUpgrade Omni Interaction Configuration, perform these tasks.

1. In Setup, find and select **Omni Interaction Configuration**.
2. In the Label field, type RetainDesignerSettingOnUpgrade.
3. In the Value field, type true.
4. Save your configuration.