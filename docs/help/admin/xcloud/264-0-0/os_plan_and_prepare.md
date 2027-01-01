---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a72e0b2841860287e2c15aefff6ab52ff99afba1c18ec378c817093cf7f963e
title: Plan and Prepare for Your Omnistudio Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_plan_and_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_plan_and_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc6e63e74e6fef82ddd162b95c6f17dbfaf114195783fc309f11d3715652af80
description: Plan and prepare for Omnistudio.
products:
  - Omnistudio
release: "264"
---
# Plan and Prepare for Your Omnistudio Implementation

Plan and prepare for Omnistudio.

Now that you’ve learned what Omnistudio does, let’s walk you through some key concepts before you begin your implementation.

- **[Omnistudio Naming Conventions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_naming_conventions.htm&release=264.0.0&type=5)**  
    When creating an Omnistudio component, such as an Omnistudio Data Mapper, Flexcard, Integration Procedure, or an Omniscript, follow the naming conventions on this page.
- **[Omnistudio sObject Descriptions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_sobject_descriptions.htm&release=264.0.0&type=5)**  
    The table on this page lists Omnistudio sObjects, their descriptions, and which objects you must grant read access to so that customers can view Omnistudio components.
- **[Newport Design System](https://help.salesforce.com/s/articleView?id=xcloud.os_customizable_style_guide_for_newport_design_system_8264.htm&release=264.0.0&type=5)**  
    Use the Newport Design System to design, customize, and preview your Omniscripts directly within the designer canvas without switching between design and preview modes. The system offers Newport and Newport Storybook themes in addition to the existing Lightning theme. The Newport theme is available in the designer canvas and preview alongside the Lightning theme. The Newport Storybook theme is available only in the designer preview, alongside the Newport and Lightning themes. Previously, the Omniscript Designer canvas supported only the Lightning theme, while preview mode supported both Newport and Lightning.
- **[Callable Implementations](https://help.salesforce.com/s/articleView?id=xcloud.os_callable_implementations.htm&release=264.0.0&type=5)**  
    Vlocity Apex classes and the Remote Actions of Omniscripts and Integration Procedures support the Callable interface.
- **[Add Apex Class Permissions Checkers](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_add_an_apex_class_permissions_checker.htm&release=264.0.0&type=5)**  
    Enable specific access to the classes used by remote action APIs for each user profile, permission set, or permission set group. Configure Apex class permissions checkers to ensure that users require explicit access to the Apex class that administers the remote action called from an Omniscript, Flexcard, Integration Procedure, or REST API.
- **[View the Namespace and Version of Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package_8315.htm&release=264.0.0&type=5)**  
    Omnistudio can be installed as a managed package. The package might be for a Cloud product (such as Insurance or Communications) or Omnistudio Foundation. You can check the namespace and version of your managed package, which you might need for planning upgrades or troubleshooting.
- **[Standard Omnistudio Content and Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&release=264.0.0&type=5)**  
    With the Omnistudio permission set license, standard Omnistudio content runs in standard runtime. From the Lightning App and Experience Builders, add standard content to a Lightning or Experience Cloud site with standard Omniscript and Flexcard components. Standard Omnistudio components built by Salesforce Industries, such as Health Cloud and Financial Services Cloud, are available. You can also use standard components instead of custom-generated components to run custom content in the standard runtime.
- **[Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_std.htm&release=264.0.0&type=5)**  
    Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.