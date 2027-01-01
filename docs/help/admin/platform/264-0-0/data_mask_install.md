---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea1a589c0fef8baab3c90fbd1dc72c69773529c7ce0a51e20a9b744c525946a2
title: Install the Managed Package in a Production Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11702af5186fd24fde5abcaa0a952dff89ec9ba9cf41dbeebf3a41296d313a3d
description: Data Mask is a managed package that you install in your production org. You can run the masking process from any new sandbox created from the production org. To install and use Data Mask, you must enable certain features in your production org and specify user permissions. After you install the package, Salesforce automatically upgrades it with new features and bug fixes. Data Mask currently supports API version 50.0.
products:
  - Salesforce Platform
release: "264"
---
# Install the Managed Package in a Production Org

Data Mask is a managed package that you install in your production org. You can run the masking process from any new sandbox created from the production org. To install and use Data Mask, you must enable certain features in your production org and specify user permissions. After you install the package, Salesforce automatically upgrades it with new features and bug fixes. Data Mask currently supports API version 50.0.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Ensure that your organization has the Data Mask User permission set licenses. To purchase more licenses, contact your Salesforce account executive.

1. Enable MyDomain and Lightning Experience features in your production org.
2. Follow the standard process for installing a managed package by using the [Data Mask package link](https://sfdc.co/datamask-install).
3. Assign these permissions and profiles to your users in your production org.
    
    - Modify All Data user permission. If your user doesn’t have this permission or write access for the objects being masked, the masking process still runs, but those objects aren’t masked.
    - API Enabled user permission
    - System Administrator user profile
    
    If you manually add a user to your sandbox org who runs a data mask, assign the same permissions and profiles for that user.
4. Assign the Data Mask User permission set license to your user.
5. Assign the Data Mask permission set included in the installed package to your user.

- **[Install in Existing Sandboxes](https://help.salesforce.com/s/articleView?id=platform.install_in_existing_sandboxes.htm&release=264.0.0&type=5)**  
    To use Data Mask in sandboxes created before you installed the managed package in your production org, additional steps are required.
- **[Add Configuration Security by Using Named Credentials](https://help.salesforce.com/s/articleView?id=platform.data_mask_using_named_credentials.htm&release=264.0.0&type=5)**  
    If your organization requires heightened security when making configuration changes, enhance your Data Mask configuration security. Use a named credential with an Auth provider and a connected app to provide a secure connection to the Salesforce Metadata API. This feature is available in Data Mask version 4.2 and later.

#### See Also

- [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&type=5&language=en_US)
- [Install a Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&type=5&language=en_US)
- ["View All" and "Modify All" Permissions Overview](https://help.salesforce.com/s/articleView?id=platform.users_profiles_view_all_mod_all.htm&type=5&language=en_US)
- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)
- [Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_assigning.htm&type=5&language=en_US)