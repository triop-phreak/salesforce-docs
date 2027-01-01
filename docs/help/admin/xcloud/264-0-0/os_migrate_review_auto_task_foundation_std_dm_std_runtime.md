---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76acb4919d7c335b179ceeeed43fe9d4245eb01d57243cd902a5127456f3c6a9
title: Review the Automated Tasks (Omnistudio Foundation Package and Standard Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_review_auto_task_foundation_std_dm_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_review_auto_task_foundation_std_dm_std_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b822bae58233596dded53c33c821831266e936d2c8358e0a10ebc1e5e4f7640
description: "The Omnistudio Migration Assistant automates these tasks to simplify and streamline your migration process:"
products:
  - Omnistudio
release: "264"
---
# Review the Automated Tasks (Omnistudio Foundation Package and Standard Data Model)

The Omnistudio Migration Assistant automates these tasks to simplify and streamline your migration process:

- Switch to the standard runtime: Turns off the **Managed Package Runtime** setting in the Omnistudio Settings page. This makes sure that the Omnistudio components operate within the Omnistudio standard runtime environment.
- Update references to Omnistudio components after migration: Updates component names to remove special characters such as underscores during migration. For example, a component named My\_Flexcard is converted to MyFlexcard.
    - Flexcard and Data Mapper: Updates the Flexcard name and Data Mapper name.
    - Omniscript: Updates the type, subtype, and language combination.
    - Integration Procedure: Updates the type and subtype.
- Update Remote actions: Updates Apex classes used in remote actions to work with the standard runtime. For example, classes that previously implemented `VlocityOpenInterface` and `VlocityOpenInterface2` are converted to use `System.Callable` with the required call method.
- Migrate Custom Labels: Migrates Custom Labels and updates references in Omniscripts, Integration Procedures, and other Omnistudio components. You can continue using c=Custom Labels as before, including multi-language translations.
- Migrate Custom Lightning web components: Migrates all custom Lightning web components that extend `omniscriptBaseMixin` or override Omniscript elements from the managed package runtime to the standard runtime. This includes updating namespaces in HTML, JavaScript, and `*.js-meta.xml` files.
    
    Example:
    
    - HTML
        
        Before migration:
        
        ```
        <template>  
          		<omnistudio-input></omnistudio-input>  
        </template>
        ```
        
        After migration:
        
        ```
        <template>  
          		<c-input></c-input>  
        </template>
        ```
    - JavaScript
        
        Before migration:
        
        ```
        import OmniscriptText from 'omnistudio/omniscriptText';  
        import tmpl from './customomniscriptText.html';  
        export default class CustomOmniscriptText extends OmniscriptText {  
          				render() {  
            					return tmpl;  
         				 }  
        }
        ```
        
        After migration:
        
        ```
        import OmniscriptText from 'c/omniscriptText';  
        import tmpl from './customomniscriptText.html';  
        
        
        export default class CustomOmniscriptText extends OmniscriptText {  
        render() {  
        return tmpl;  
         				 }  
        }
        
        ```
- Update Lightning Pages: Updates all Omniscripts and Flexcards deployed on Lightning pages that were previously using the Omnistudio standard wrapper, `runtime_omnistudio:omniscript`, or any custom LWC wrappers, replacing them with the standard runtime components so they work seamlessly post-migration. The Omnistudio Migration Assistant also updates references that use `runtime_omnistudio:omniscript`, which contain special characters in type and subtype.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    This task is automated only if your components are embedded inside the Omnistudio standard wrapper, `runtime_omnistudio:omniscript`, or any custom LWC wrappers. See [Update Components Deployed on Lightning Pages](https://help.salesforce.com/s/articleView?id=xcloud.os_update_comps_deploy_lightning_page.htm&release=264.0.0&type=5 "To ensure that your components deployed on Lightning pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, check your Lightning page for all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC), and replace those with the standard components.").
- Update Community Pages: Updates all Omniscripts and Flexcards deployed on Experience Cloud sites or Community pages that were previously using the Omnistudio standard wrapper, `runtime_omnistudio:omniscript`, or any custom LWC wrappers, replacing them with the standard runtime components so they work seamlessly post-migration. The Omnistudio Migration Assistant also updates references that use `runtime_omnistudio:omniscript`, which contain special characters in type and subtype.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    This task is automated only if your components are embedded inside the Omnistudio standard wrapper, `runtime_omnistudio:omniscript`, or any custom LWC wrappers. See [Update Components Deployed on Experience Cloud Site or Community Pages](https://help.salesforce.com/s/articleView?id=xcloud.os_update_comps_exp_community_page.htm&release=264.0.0&type=5 "To ensure that your components deployed on Experience Cloud sites or Community pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, replace all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC) with the standard components.").