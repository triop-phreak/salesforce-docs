---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d5454df75465c47e238b23bb7e9efec2b97d04f36b32f31e756ea4a5f97e686
title: Modify Your Extended B2BSampleApp Class (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_modify_your_extended_b2bsampleapp_class_from_winter_24_onwards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_modify_your_extended_b2bsampleapp_class_from_winter_24_onwards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d40c75eb405e3c3b61d7c26f0d4e446a65e10546b1cd763f2c3c30b0359d9da3
description: If you extend the B2BSampleApp class, you're required to make certain modifications to your extended class.
products:
  - Communications
release: "264"
---
# Modify Your Extended B2BSampleApp Class (Managed Package)

If you extend the B2BSampleApp class, you're required to make certain modifications to your extended class.

These modifications are required because the Software Development Kit (SDK) loading mechanism for this class has changed from this release onwards.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. If your extended custom class doesn't already have these modules, then import them:
    
    ```
    import { routeDetails, updateAPIConfigDetails } from "vlocity_cmt/b2bNavigationUtil";
    import { getParameterByName} from 'vlocity_cmt/b2bUtils';
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    You can easily extend and deploy Lightning Web Components (LWCs) in Enterprise Sales Management. See ​[Add a New Button in the Cart Summary Pane (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_new_button_in_the_cart_summary_pane_63697.htm&release=264.0.0&type=5 "In Enterprise Sales Management, you can display additional buttons in the cart summary pane. By default, the cart summary pane has buttons labeled Add Products and Create Order. Let's say you want to add a button labeled Go To Quote. Here's how you can add this button in the cart summary pane.")​ for more information
2. Add this code to the `connectedCallback` function:
    
    ```
    if(this.session) {
        for (const [key, value] of Object.entries(this.session)) {
            updateAPIConfigDetails(key, value);
        }
    }
    this.objType = getParameterByName("c__objType");
    this.objType = this.objType ? decodeURIComponent(this.objType) : 'Quote'
    this.route = routeDetails();
    this.nList = this.route[this.objType];
    ```