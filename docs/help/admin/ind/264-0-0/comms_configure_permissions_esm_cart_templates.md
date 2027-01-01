---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47bcad1dad346236858a74d52be28b4909845d6524b446da5531cf5fe9e3b85d
title: Configure Permissions for Enterprise Sales Management Cart Templates (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_permissions_esm_cart_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_permissions_esm_cart_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e681dace7a98a3d72946c965e5a2d1eeff3852464cd4fdbc32f9ef3456c359
description: As an admin, you first enable cart templates at the organization level. After the org-wide setting is active, you can optionally configure user-specific settings to control which users can apply templates to the Enterprise Sales Management working cart.
products:
  - Communications
release: "264"
---
# Configure Permissions for Enterprise Sales Management Cart Templates (Managed Package)

As an admin, you first enable cart templates at the organization level. After the org-wide setting is active, you can optionally configure user-specific settings to control which users can apply templates to the Enterprise Sales Management working cart.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

Admins use theESMGuidedGetConfigData Integration Procedure to configure permissions for ESM cart templates.

1. Enable Organization-Level Visibility
    
    The enableCartTemplate global setting controls the visibility of the Cart Templates tab in the Enterprise Sales Management product catalog. This setting is set to false by default to prevent users from seeing an empty template tab before any templates are created.
    
    To enable and configure access and visibility settings for Enterprise Sales Management cart templates, update the integration procedure settings.
    
    1. Navigate to your Integration Procedures.
    2. Find and open the ESMGuidedGetConfigData Integration Procedure.
    3. Locate the ConfigData block within the structure.
    4. To enable the feature, add or update the field enableCartTemplate and set its value to true.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Ensure that the key name is exactly as specified, that is, enableCartTemplate, to avoid configuration errors.
2. Configure User-Level Permissions
    
    If you've enabled the ESMPermissionBasedFeatureAccess flag in the CPQ configuration settings, you can assign the Apply Enterprise Cart Template permission in the customer permissions section to control template application functionality. This allows for granular control over who can apply templates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note This setting is optional and is only applicable if you've enabled the Enterprise Sales Management custom permissions flag. Without this custom permission, users can still view the Cart Templates tab, but the option to apply a template remains disabled.