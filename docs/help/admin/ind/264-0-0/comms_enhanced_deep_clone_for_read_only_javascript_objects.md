---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aebad1f982d327086c56785d4d3240cd7b1366daec090ef0d2772abdbffadc2
title: Enhanced Deep Clone for Read-Only JavaScript Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enhanced_deep_clone_for_read_only_javascript_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enhanced_deep_clone_for_read_only_javascript_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4236738557bd4c70587cb15d3f6892dac5488c656ea162a44803e0aa6e14c9ae
description: The enhancedDeepClone() utility function efficiently creates a modifiable deep copy of read-only JavaScript objects in Lightning web components (LWCs). This function replaces the older, less efficient deepClone() method, and is recommended for all new customizations to enable data modification.
products:
  - Communications
release: "264"
---
# Enhanced Deep Clone for Read-Only JavaScript Objects (Managed Package)

The `enhancedDeepClone()` utility function efficiently creates a modifiable deep copy of read-only JavaScript objects in Lightning web components (LWCs). This function replaces the older, less efficient `deepClone()` method, and is recommended for all new customizations to enable data modification.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Developer**, and **Unlimited** Editions |

Data passed between LWCs is read-only by default. To modify this data, such as changing values of specific nodes, create a deep copy of the JavaScript object. Use the `enhancedDeepClone()` utility function to efficiently create a modifiable deep copy of a read-only object. This function eliminates the expensive string creation and parsing operations in the older `deepClone()` method. The `deepClone()` method remains in `b2bBaseComponent` for backward compatibility.

- **[Use enhancedDeepClone in a Custom LWC (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_use_enhanceddeepclone_in_a_custom_lwc.htm&release=264.0.0&type=5)**  
    Use the `enhancedDeepClone()` utility function in your custom Lightning web component (LWC) to create a modifiable copy of read-only JavaScript objects. This function also supports copying objects created directly within your LWC, providing flexibility for your data manipulation tasks.
- **[Optimized Performance with Targeted Cloning (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_optimize_performance_with_targeted_cloning.htm&release=264.0.0&type=5)**  
    To maximize performance, clone only the specific object nodes that you want to modify. This approach creates an object where only the specified node is modifiable, and the other nodes of the object remain in their original read-only state.