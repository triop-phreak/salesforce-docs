---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a66739fe003c65c1ddf28f3540decf7928b01443f0433aaaa50be88eeabedb
title: Approve and Set Up Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_approve_and_set_up_validation_cart_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_approve_and_set_up_validation_cart_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b954cf63c7f81b8b6e30b8b0d48d837cb21e09b54fda434d83064205965e41
description: Complete the template setup by approving it and adding tags for better searchability. Optionally, implement custom validation logic to display location- and subscriber-based eligibility warnings.
products:
  - Communications
release: "264"
---
# Approve and Set Up Validation

Complete the template setup by approving it and adding tags for better searchability. Optionally, implement custom validation logic to display location- and subscriber-based eligibility warnings.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

1. **Basic Approval**
    
    After creating a template, follow these steps to approve it and make it available to users:
    
    1. Locate the **Sales Config Template** record using the Template ID.
    2. Change the status from **Draft** to **Approved**.
    3. Add Tags to the template. Tags are optional but recommended, as they improve searchability and help locate similar templates. Tags are also helpful for building AI-driven use cases with the templating APIs.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note Make sure that the templates are in **Approved** status before they appear in the Enterprise Sales Management UI.
2. **Advanced Setup: Location-Based Template Validation**
    
    To display eligibility warnings for templates based on specific locations or subscribers, admins can optionally implement custom validation logic:
    
    1. Create a custom post-hook for the CPQ SearchSalesConfigTemplate API.
        
        This hook should contain the logic to filter templates based on location or subscriber criteria.
    2. Register your implementation class in Interface Implementation for CPQ under the CPQAppHandlerHook.
    
    When implemented, templates that are ineligible for the selected locations display a warning icon in the template list, helping users identify incompatible templates before applying them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note This setup is optional. Without the custom hook, template validation still occurs when products are added to the working cart.