---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f572a627421737b8fa39d6792e020ed48cf228725d49c33743f12ca71613e0d4
title: XOM Administration Panel Shows Not Configured for OM Standard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_xom_administration_panel_shows_not_configured_for_om_standard_242866.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_xom_administration_panel_shows_not_configured_for_om_standard_242866.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca226657db31c7c6e74c07e3ec4955ac8abbc3029491bbe8066ef5336d45380
description: You've upgraded or installed OM, and clicked the Configure for Order Management Standard button on the XOM Administration panel. But the panel says that OM Standard is not yet configured. By changing a couple of settings, you can fix the issue and complete your OM configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# XOM Administration Panel Shows Not Configured for OM Standard

You've upgraded or installed OM, and clicked the **Configure for Order Management Standard** button on the XOM Administration panel. But the panel says that OM Standard is not yet configured. By changing a couple of settings, you can fix the issue and complete your OM configuration.

Sometimes after upgrading or installing OM, a required interface implementation value is set incorrectly, and you have to manually correct it. You haven't done anything wrong. It's a problem that occasionally crops up within OM itself. After you correct it, you won't have to do it again.

**The Vlocity XOM Administration Panel**

![The XOM Admin panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_admin_error.png)

To fix this issue, follow the steps listed here. Each step is covered in detail in the following sections.

1. Correct the **OdinAPIHandler** interface implementation. A correct setup has only the following item as active or default: `XOMOMStandardOdinAPIHandler`
2. Correct the **XOMSupplementalOrderLifeCycle** interface implementation. A correct setup has only the following item as active or default:`XOMSupplementalOrderLifecycleImpl`
3. Return to the XOM Administration panel and if the error is still saying that OM is not configured, click the **Configure for Order Management Standard** button again.

## Result

The environment is properly set up for OM Standard.

- **[Correct the OdinAPIHandler interface implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_odinapihandler_interface_implementation_242891.htm&release=264.0.0&type=5)**  
    The OdinAPIHandler interface implementation must be adapted for use with OM Standard.
- **[Correct the XOMSupplementalOrderLifeCycle interface implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_xomsupplementalorderlifecycle_interface_implementation_242957.htm&release=264.0.0&type=5)**  
    The XOMSupplementalOrderLifeCycle interface implementation must be adapted for use with OM Standard.
- **[Configure the Environment for Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_the_environment_for_order_management_standard_243019.htm&release=264.0.0&type=5)**  
    Access the job that configures the environment for Order Management Standard in Vlocity XOM Administration.