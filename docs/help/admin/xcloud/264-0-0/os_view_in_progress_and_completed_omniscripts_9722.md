---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9db60c67eeda5380e41ce4de9814b80f2a975b3d9c54188ddefbe671ab6c6eba
title: View In-Progress and Completed Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_view_in_progress_and_completed_omniscripts_9722.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_view_in_progress_and_completed_omniscripts_9722.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c537c1c6f0362708a35f15a9c23b24f9791a39031e2d1886d58be4671c8ede
description: Enable users to view in-progress Omniscripts that have been saved for later by using Visualforce pages and the Vlocity Omniscript Workbench.
products:
  - Omnistudio
release: "264"
---
# View In-Progress and Completed Omniscripts

Enable users to view in-progress Omniscripts that have been saved for later by using Visualforce pages and the Vlocity Omniscript Workbench.

Use prebuilt Visualforce pages for Accounts and Contacts, create custom Visualforce pages for additional records, or view all records in the Vlocity Omniscript Workbench.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note If an Omniscript launches from the context of a Contact or Account record, you can view all in progress or completed Omniscripts for that specific Account or Contact under the **Customer Story** section.

## Display Saved Omniscript Instances for Accounts and Contacts

Add the provided **OmniScriptInstanceAccountPage** Visualforce page to the **Account layout** or the **OmniScriptInstanceContactPage** to the **Contact layout**.

- **[Display Saved Omniscript Instances on ObjectRecord Pages](https://help.salesforce.com/s/articleView?id=xcloud.os_view_in_progress_and_completed_omniscripts_9722.htm&release=264.0.0&type=5)**  
    Display saved Omniscript instances on an object record page by creating a Visualforce page and adding the component to the object's layout.
- **[View All Saved Omniscript Instances](https://help.salesforce.com/s/articleView?id=xcloud.os_view_in_progress_and_completed_omniscripts_9722.htm&release=264.0.0&type=5)**  
    View all Saved Omniscript instances by opening the Omniscript Workbench.

## Display Saved Omniscript Instances on ObjectRecord Pages

Display saved Omniscript instances on an object record page by creating a Visualforce page and adding the component to the object's layout.

1. Create a new Visualforce page.
2. Copy and paste the following code into a new Visualforce page.
    
    ```
    <apex:page standardStylesheets="false" showHeader="true" standardController="ObjectName" extensions="NS.PlatformVFPageControllerBase" sidebar="true" docType="html-5.0" >
    
    <NS:OmniScriptInstanceComponent standardController="{!stdController}"/>
    
    </apex:page>
    ```
3. Replace these variables in the code with the appropriate values:
    
    - **ObjectName** Enter the API name of the standard or custom object.
    - **NS** : Enter the Namespace of the package. For more information, see [View the Namespace and Version of Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package_8315.htm&release=264.0.0&type=5 "Omnistudio can be installed as a managed package. The package might be for a Cloud product (such as Insurance or Communications) or Omnistudio Foundation. You can check the namespace and version of your managed package, which you might need for planning upgrades or troubleshooting.").

## View All Saved Omniscript Instances

View all Saved Omniscript instances by opening the Omniscript Workbench.

To open the Omniscript Workbench:

1. Open the Salesforce App Launcher.
2. Click **Omniscript Workbench**.