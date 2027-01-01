---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f2ac7cb6eaa841226e1926eea7e2cea66a2bd9aa0a334843a1eb6e08014c20
title: Download and Deploy Contact Center Console Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_download_contact_center_console_to_a_spring_24_or_later_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_download_contact_center_console_to_a_spring_24_or_later_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0faf37593b82b703e0a3216bea093669eeaf410b0050269e529b78b66f2ba16
description: Contact Center Console components are available to you as static resources in your Salesforce org. To use these components, download and then deploy them into your org.
products:
  - Energy and Utilities
release: "264"
---
# Download and Deploy Contact Center Console Components

Contact Center Console components are available to you as static resources in your Salesforce org. To use these components, download and then deploy them into your org.

The Contact Center Console components are available in zip files stored as static resources in your org. However, these components aren't ready to use until you download the zip files, extract them, and then deploy the extracted components to the correct locations in your Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Contact Center Console is supported only in orgs that use Standard OmniStudio Content, and Standard OmniStudio Content and Runtime. To determine which version of OmniStudio is running in your org, see

[Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&release=264.0.0&type=5 "Learn more about the versions of OmniStudio and how to tell which version you're using.").

## Summary of Steps

To download and deploy the Contact Center Console components, complete each of these tasks:

- **[Prepare Your Org for Contact Center Console Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_console_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5)**  
    Configure your org and install desktop utilities to prepare for the download and deployment of Contact Center Console resources.
- **[Install Salesforce Open CTI for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.installing_salesforce_open_cti.htm&release=264.0.0&type=5)**  
    Install the Salesforce Open CTI to enable service agents to receive calls and use the Identity Verification feature in Energy and Utility Contact Console Center.
- **[Download Datapacks for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_console_download_static_resources_datapacks.htm&release=264.0.0&type=5)**  
    Download Contact Center Console datapacks from static resources and save them on your computer.
- **[Deploy Vlocity Datapacks for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_console_deploy_vlocity_datapacks.htm&release=264.0.0&type=5)**  
    After you download the Contact Center Console datapacks, migrate them to your Salesforce org.
- **[Set up Action Launcher for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_action_launcher.htm&release=264.0.0&type=5)**  
    With Action Launcher, your service agents can quickly find and launch actions to help resolve customer requests and issues. For example, agents can initiate a fee-reversal flow or launch a service-order action from Action Launcher.
- **[Deploy Identity Verification Datapacks for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_deploy_idv_datapacks_for_contact_center_console.htm&release=264.0.0&type=5)**  
    Deploy Identity Verification (IDV) components to your target org for the Contact Center Console app.
- **[Deploy Salesforce Datapacks for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_console_deploy_salesforce_datapacks.htm&release=264.0.0&type=5)**  
    After you download Contact Center Console SFDX datapacks, deploy them to your Salesforce org.
- **[Deploy Sample Data for Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_console_deploy_sample_data.htm&release=264.0.0&type=5)**  
    Deploy sample data to test the features of Contact Center Console in your org.