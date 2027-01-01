---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f7197298119942c01d0dea886bdc456ca430a0d0a1cd2c8b2eb9f26690f6903
title: Install Managed Packages for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_install_managed_packages_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_install_managed_packages_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9458f2f8a1fe4252cc014bbfbfffd044588fe62d2a4c9f4fce5322d93e498fb
description: Managed packages are the first packages you install in your Insurance install or upgrade process.
products:
  - Insurance
release: "264"
---
# Install Managed Packages for Insurance

Managed packages are the first packages you install in your Insurance install or upgrade process.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important Before you install a managed package, make sure you're ready to proceed. Salesforce doesn't support uninstalling managed packages.

1. Go to the [Insurance Release Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_release_summary.htm&release=264.0.0&type=5 "Get release summaries for Insurance minor releases delivered each Winter, Spring, and Summer.") to find the managed package you want to install.
2. Click or copy and paste the link to the current package.
3. Select which users to install for, then click **Install**.
    
    ![The Install for All Users option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/installforallusers_800.png)
4. On the **Approve Third-Party Access** window, confirm that all options are selected, select **Yes, grant access to these third-party websites**, then click **Continue**.
    
    ![Approve Third-Party Access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/approvethirdpartyaccess.png)
    
    The example.com and vlocity.com websites are safe and trusted sites. You must grant access to these sites for the managed package to install.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If this window doesn't appear, these options are already selected.
    
    If you get errors about missing entity objects, make sure you've assigned the permission set licenses required for those objects. After assigning the licenses in a production org, refresh your sandbox org. For information about licensing, see [Package Installation Flows](https://help.salesforce.com/s/articleView?id=ind.insurance_package_installation_flows.htm&release=264.0.0&type=5 "Insurance uses managed and unmanaged packages that you install in a certain order. The number of packages you install depends on which features you plan to use.").
5. Wait. The managed package can take longer to install than the standard Salesforce timeout.
    
    ![The Install Vlocity timeout error.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/installtimeout_800.png)
6. Verify that the package installed:
    
    1. From Setup, enter Installed Packages in the Quick Find box, then select **Installed Packages**.
    2. Confirm that the Vlocity package is present.
        
        The Installed Packages UI
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important Don't start installing the other packages until the managed package installation is complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Licensed seats are required only for Production orgs, so you won’t see a **Manage Licenses** link for Sandbox orgs.