---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e2f29d9fbb2bdc4788ef74e461003ca15a3e442492a395586620152c9c8834
title: Deploy Application Approval Datapacks for Utility Self Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_ssp_deploy_application_approval_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_ssp_deploy_application_approval_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ed2a5459bac7bc6e1afdc6a9228bdcdb3e20f6c160521111b10bce76a5f5979
description: After you download the Application Approval datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Application Approval Datapacks for Utility Self Service Portal

After you download the Application Approval datapacks, migrate them to your Salesforce org.

Before you begin:

Extract EUC\_ProgramApplnApproval\_Sfdx\_Datapacks to the ProgramApplnApproval\_SFDX folder. Create the folder if it doesn't already exist.

1. For each folder, create the file **sfdx-project.json** which contains the following code:
    
    ```
    {
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "59.0"
    }
    ```
2. Move the **package.xml** file from salesforce\_sfdx/main/default to the ProgramApplnApproval\_SFDX folder.
    
    ![ProgramApplnApproval\_SFDX folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/applnapp_sfdx_folder.png)
3. Open ProgramApplnApproval\_SFDX in Visual Studio Code.
4. Authenticate your org if you have not already done so. See [Prepare Your Org for Utility Self Service Portal Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_ssp_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5 "Configure your org and install desktop utilities to prepare for the download and deployment of Utility Self Service Portal resources.").
5. Deploy components from to your target org.
    1. In VSCode, in the left panel, right-click the salesforce-sfdx folder.
        
        For Mac devices, CMD + click the salesforce-sfdx folder.
    2. Click **SFDX: Deploy Source to Org**.
        
        If deployment fails for any component, select the components that failed and deploy them individually.

After all datapacks are deployed, assign permission sets to your users and then perform post-deployment steps on your target org. See [Configure Permissions for Utility Self Service Portal Users](https://help.salesforce.com/s/articleView?id=ind.energy_t_personas_and_permission_sets_for_utility_self_serveportal_300019.htm&release=264.0.0&type=5 "Service administrators, and prospective and current utility customers are common types of Utility Self Service Portal users. Learn more about the recommended permissions for these users.") and [Post Deployment Steps for Utility Self Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_t_post_migration_on_target_org_299820.htm&release=264.0.0&type=5 "After downloading and deploying the Utility Self Service Portal static resources and assigning permission sets, complete these post-deployment steps.").