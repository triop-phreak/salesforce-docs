---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3a64e8ed8ced8863fcdcb6b9373e25e1557ba28c74725c0de16c309d27bffd4
title: Enable the Omnistudio Standard Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_standard_omnistudio_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a84840a0e3dcee22ff61509e74729251bad75a136c1480efb3139c3b295958e0
description: The standard designer is available to new and existing users by default, depending on the Omnistudio license and version in your Salesforce org. If necessary, you can switch to the managed package designer. However, if you switch to the managed package designer, you can't edit components that are created or modified using the standard designer.
products:
  - Omnistudio
release: "264"
---
# Enable the Omnistudio Standard Designer

The standard designer is available to new and existing users by default, depending on the Omnistudio license and version in your Salesforce org. If necessary, you can switch to the managed package designer. However, if you switch to the managed package designer, you can't edit components that are created or modified using the standard designer.

Before you begin, make sure that you’re on Omnistudio standard runtime.

To check whether the standard designer is available by default in your org, see [Omnistudio Standard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_designers_common.htm&release=264.0.0&type=5 "In addition to the managed package designer, Omnistudio offers a standard designer for Flexcards, Omniscripts, Integration Procedures, and Data Mappers in the standard runtime. The standard designer provides ease of navigation and improved performance. All the existing elements and configurations from the managed package designer are available in the standard designer.").

1. In Setup, find and select **Omnistudio Settings**.
2. Turn off the **Managed Package Designer** setting.
    
    If an Omnistudio component is open in the managed package designer when you switch to the standard designer, an error appears.

- **[Retain the Designer Setting on Org Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_retain_the_designer_setting_on_org_upgrade.htm&release=264.0.0&type=5)**  
    When you upgrade the package installation in your org, if you're using the standard runtime and package designer, the designer switches to standard designer after upgrade. To retain the designer of your choice, enable the RetainDesignerSettingOnUpgrade Omni Interaction Configuration.