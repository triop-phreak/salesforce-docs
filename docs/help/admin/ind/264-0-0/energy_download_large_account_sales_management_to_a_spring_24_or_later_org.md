---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134c4a47096223dec5ef625bdfcbd430e5936b59cb7dbcdafe20a69232851a9d
title: Download and Deploy Large Account Sales Management Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_download_large_account_sales_management_to_a_spring_24_or_later_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_download_large_account_sales_management_to_a_spring_24_or_later_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80c2b6dc257cee9df204634d070f88e46cb3efe3900b93ec2fd0e40413df547d
description: Large Account Sales Management components are available to you as static resources in your Salesforce org. To use these components, download and then deploy them into your org.
products:
  - Energy and Utilities
release: "264"
---
# Download and Deploy Large Account Sales Management Components

Large Account Sales Management components are available to you as static resources in your Salesforce org. To use these components, download and then deploy them into your org.

The Large Account Sales Management components are available in zip files stored as static resources in your org. However, these components aren't ready to use until you download the zip files, extract them, and then deploy the extracted components to the correct locations in your Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note If you encounter any errors while deploying Large Account Sales Management components, see [Troubleshoot Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_troubleshoot.htm&release=264.0.0&type=5 "Troubleshoot issues that can occur in deploying Large Account Sales Management.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Large Account Sales Management is supported only in orgs that use Standard OmniStudio Content, and Standard OmniStudio Content and Runtime. To determine which version of OmniStudio is running in your org, see

[Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&language=en_US&type=5)

## Summary of Steps

To download and deploy the Large Account Sales Management components, complete each of these tasks:

- **[Prepare Your Org for Large Account Sales Management Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5)**  
    Configure your org and install desktop utilities to prepare for the download and deployment of Large Account Sales Management resources.
- **[Download Datapacks for Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_download_static_resources_datapacks.htm&release=264.0.0&type=5)**  
    Download Large Account Sales Management datapacks from static resources, and save them to your computer.
- **[Deploy Apex Classes](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_apex_classes.htm&release=264.0.0&type=5)**  
    Deploy the Apex Classes from the SFDX datapack.
- **[Deploy EPC Datapacks](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_epc_datapacks.htm&release=264.0.0&type=5)**  
    After you download the EPC datapacks, migrate them to your Salesforce org.
- **[Deploy Vlocity Datapacks for Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_vlocity_datapacks.htm&release=264.0.0&type=5)**  
    After you download the Large Account Sales Management Vlocity datapacks, migrate them to your Salesforce org.
- **[Deploy Salesforce Datapacks for Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_salesforce_datapacks.htm&release=264.0.0&type=5)**  
    After you download the Large Account Sales Management SFDX datapacks, migrate them to your Salesforce org.
- **[Deploy Sample Data for Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_sample_data.htm&release=264.0.0&type=5)**  
    Deploy sample data to test the features of Large Account Sales Management in your org.