---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12df2ca839f6f2c9572103572fe72dadce22aca2cf66031759d68dd65568d209
title: Installing the ​Salesforce Industries Communications, Media, and Energy Applications Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_installing_the__salesforce_industries_communications__media__and_energy_applications_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_installing_the__salesforce_industries_communications__media__and_energy_applications_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04c9c7d15deef1a93cb55d5dd0aa16019294123b48e9f3603f4c13b67a7fcdd8
description: Steps for installing the CME package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Installing the ​Salesforce Industries Communications, Media, and Energy Applications Package

Steps for installing the CME package.

These steps apply to CME releases for Winter '19 and later.

Before you install the ​Salesforce Industries Communications, Media, and Energy (CME) package, see [Preparing to Install the ​Salesforce Industries Communications, Media, and Energy Applications Package](https://help.salesforce.com/s/articleView?id=ind.comms_preparing_to_install_the__salesforce_industries_communications__media__and_energy_vlocity_applications_package.htm&release=264.0.0&type=5 "Before installing the applications package for ​Salesforce Industries Communications, Media, and Energy you must complete the following pre-installation steps. These steps help to ensure the managed package deploys successfully.")

To install the ​Salesforce Industries Communications, Media, and Energy package:

1. Go to the [​Salesforce Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&release=264.0.0&type=5 "This topic lists the release information for the latest ​Communications, Media, and Energy & Utilities (CME) managed package. Before installing the current CME managed package, see the installation instructions and make sure you follow the installation path. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.") and click the installation URL for the release package.
    
    You can also right-click the Installation URL, select Copy link address from the context menu, and paste the bolded portion of the URL containing the package ID as shown in the example below after the domain name in your URL, replacing the rest of your URL.
    
    `https://login.salesforce.com/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Before you install the package, make sure you have selected the correct product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If a Non-Salesforce Application warning appears, ignore it and continue with the package installation. The warning does not prevent the package from installing correctly.
2. Select a Salesforce install option. Salesforce recommends **Install for All Users**.
    
    ![CME install options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/install_all_users.png)
3. If you selected **Install for Specific Profiles**, scroll down to the Select Specific Profiles section. Next to user profiles that should have access to CME Applications, change **No Access** to **Full Access**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    This step maps CME preconfigured profiles to your existing profiles. Mapping profiles grants additive access to the new CME objects, page layouts, record types, and fields—it does not overwrite any existing access on your existing profiles. If you skip this step, you must manually configure your profiles. There is no post-install option to apply CME profiles. It must be done at this stage of installation.
4. Click **Install**.
5. If you see the Approve Third Party Access window, select the option to grant access and click **Continue**.
    
    CME packages are large and take longer to install than Salesforce's timeout window allows. You'll get an email message when the installation is finished.
    
    You can check the progress of your deployment:
    
    - Click Setup.
    - Type Environments in the **Quick Find** field.
    - From the search results, click **Deployment Status**.
        
        ![Deployment Status page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_deploystatus.png)
    
    Once the deployment is complete, the status turns green. A few moments after the status turns green, the version number updates and an email arrives, informing you that the upgrade was successful.
    
    In the browser window, clicking **Done** takes you to the Installed Packages page where you can verify that the CME package installed successfully. Release version numbers are listed at [​Salesforce Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&release=264.0.0&type=5 "This topic lists the release information for the latest ​Communications, Media, and Energy & Utilities (CME) managed package. Before installing the current CME managed package, see the installation instructions and make sure you follow the installation path. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.").
6. Go to [Post-Install Steps for CME, Order Management, and Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.comms_post_install_steps_for_cme__order_management__and_contract_lifecycle_management.htm&release=264.0.0&type=5 "You must perform all of the post-install steps for CME, and if you are also using Order Management and/or Contract Lifecycle Management, you must perform the associated post-install steps for those products.").