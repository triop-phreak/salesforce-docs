---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a308fc7429dedf7e4c1d82ce7c8ff81d15801d32a73d05d20154f62da0003ed0
title: What OmniStudio Version Does My Org Use?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_what_omnistudio_flavor_does_my_org_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_what_omnistudio_flavor_does_my_org_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 752cd76dbe1beb7dcd83d765a927477bce8cf9f5f9cf560f1ce5d45bf2ab51ae
description: Find out which OmniStudio version your org uses as you plan your Energy & Utilities Cloud Application Suite implementation.
products:
  - Energy and Utilities
release: "264"
---
# What OmniStudio Version Does My Org Use?

Find out which OmniStudio version your org uses as you plan your Energy & Utilities Cloud Application Suite implementation.

Before you begin, see [Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&release=264.0.0&type=5 "Learn more about the versions of OmniStudio and how to tell which version you're using.").

1. Find out if your org uses OmniStudio Standard or OmniStudio for Vlocity.
    1. Go to Setup.
    2. Search for Omni Interaction Configuration.
        
        If you cannot find Omni Interaction Configuration, your org uses OmniStudio for Vlocity.
    3. In the list, look for TheFirstInstalledOmniPackage.
        
        If you find TheFirstInstalledOmniPackage, your org uses OmniStudio Standard. If not, your org uses OmniStudio for Vlocity.![TheFirstInstalledOmniPackage in Omni Interaction Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/omni_interaction_configuration.png)
2. Find out if your org uses Managed Package Runtime.
    1. Go to Setup.
    2. Search for OmniStudio Settings.
    3. Check if Managed Package Runtime is enabled.
        
        ![Managed Package Runtime Enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/managed_package_runtime_enabled.png)

See Also: [Does Your Org Use Custom or Standard Objects](https://help.salesforce.com/s/articleView?language=en_US&id=sf.os_does_your_org_use_custom_or_standard_objects.htm)