---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3d8f0b5d16c66f39dcd6699e9f9806c32887b00039a2f8929529f87155368b
title: Customize the View By Dropdown List in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_view_by_dropdown_list_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_view_by_dropdown_list_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcecfa0b94779cf165978cb4c74850a4a712daaa7353836e19b6da7844ce083d
description: To add options to the View By dropdown list, configure the ESM/CustomViewSetup integration procedure.
products:
  - Communications
release: "264"
---
# Customize the View By Dropdown List in Enterprise Sales Management (Managed Package)

To add options to the View By dropdown list, configure the ESM/CustomViewSetup integration procedure.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To configure Omnistudio components: | Omnistudio User |

By default, the View By dropdown list shows the Product Name and No Grouping options.

1. Edit the ESM/CustomViewSetup integration procedure.
2. In `ReadOnlyFields`, add the `"isGroupable": true` attribute for a field you want to edit.
    
    For example, to show Action as an option in the View By list, add `"isGroupable": true` for the Action field.
3. Save your changes.

**See Also:**

[OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)