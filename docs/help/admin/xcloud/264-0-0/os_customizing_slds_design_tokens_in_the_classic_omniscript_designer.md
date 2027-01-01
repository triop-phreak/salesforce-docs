---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3adddd1d59a904b5d73847d401a5851bfeef0a5509bdd8186317afd4e50dc1f
title: Customizing SLDS Design Tokens in the Classic Omniscript Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_customizing_slds_design_tokens_in_the_classic_omniscript_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_customizing_slds_design_tokens_in_the_classic_omniscript_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f76b7d1fdbaaf1d6e672b227a462616f875b8383ff3b01c501ab862a028154
description: "For the managed package runtime, to override a token in the classic Omniscript designer:"
products:
  - Omnistudio
release: "264"
---
# Customizing SLDS Design Tokens in the Classic Omniscript Designer (Managed Package)

For the managed package runtime, to override a token in the classic Omniscript designer:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In an Omniscript's Script Configuration, select **Edit as JSON** to open the JSON editor.
2. Add the node designTokenOverride.
3. Set the node's value to a token, and edit the token's syntax by applying these changes:
    
    1. Remove the dashes and apply camelcase to the token. For example, the token `$spacing-xx-small` must be `$spacingXxSmall`.
    2. Replace the token's $ symbol with \--lwc-.
        
        ```
        --lwc-spacingXxSmall
        ```
    3. Set the token's value, and end the line for each token in the **designTokenOverride** node using a ;.
        
        ```
        "designTokenOverride": "--lwc-spacingXxSmall: 10rem; 
                                --lwc-spacingSmall: 5rem;
                                --lwc-spacingMedium: 2rem;"
        ```
4. Activate the Omniscript, and preview it in the LWC Omniscript Designer or a Lightning page.