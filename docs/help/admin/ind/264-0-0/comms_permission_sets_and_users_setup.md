---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a5e6aadd76177bbda078810a5df1107746f7396095d732513105ebdce450aa6
title: Set Up Permission Sets and Users for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_permission_sets_and_users_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_permission_sets_and_users_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b55924e23696ad40955606275b4c44b1235b34e5f38883eabc0d87339ab60f8
description: Download, install, and assign permission sets and permission set groups for Multiplay Subscription Management. Also, create the necessary users and profiles for MSM.
products:
  - Communications
release: "264"
---
# Set Up Permission Sets and Users for Multiplay Subscription Management (Managed Package)

Download, install, and assign permission sets and permission set groups for Multiplay Subscription Management. Also, create the necessary users and profiles for MSM.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Deploy Permission sets:
    1. Download the [Communication Cloud Permission Set Groups](https://github.com/Salesforce-Industries-Process-Library/Communications-Cloud/tree/Winter-25) and [OM Permission Sets](https://github.com/Salesforce-Industries-Process-Library/Communications-Cloud/tree/Spring-24) zip files, and deploy them on your Salesforce org. See [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&type=5&language=en_US) for installation instructions.
    2. The Communication Cloud Permission Set Groups contains all the Communications Cloud Advanced permission set groups or sets. The OM Permission Set Groups has all the Order Management permission set groups or sets. The MSM Permission Set Groups has the MSM\_Content\_Configuration permission set.
    3. See [MSM\_DemoInventory](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/MSM_DemoInventory.zip) to download the **MSM\_DemoInventory** permission set zip file and deploy on target org. If you get an error message about a missing tab, perform these steps:
        
        - Load the **SalesforceComponents1** yaml files in the Project field in IDX.
        - Beside the Project field in IDX, click the **Edit** pencil icon.
        - Select the **CustomTab** option and click **Fetch DataPacks**.
            
            ![Fetched DataPacks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/salesforce_components_1.png)
        - Select the missing tab in the All datapacks section and move it to the Selected datapacks section.
        - Save your changes.
        - Select only the missing tab component in IDX and click **Migrate with Dependencies**.
        - Redeploy the MSM\_DemoInventory permission set.
    4. Verify if all permission sets are deployed in the target org without errors.
2. Create users and assign permissions:
    1. Service Agent Users: To use the MSM Agent console, users with specific setup of profiles, roles, metadata, licenses, and permissions are required to be created or updated.
        
        - For creating or updating Agent profiles, see [Create Additional User Profiles for Agents](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_additional_user_profiles_for_agents_66721.htm&type=5&language=en_US).
        - For creating or updating Agent users, see [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5&language=en_US).
    2. Request additional vlocity\_cmt licenses by sending an email request to vlocity.access@salesforce.com. After vlocity\_cmt licenses are increased, make sure the guest user is assigned the vlocity\_cmt license. To verify the same, do these steps.
        
        - From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
        - Beside Mobile Subscription Self Service Portal, click **Builder**.
        - Click the **Settings** gear icon on the left side of the community page.
        - Under Guest User Profile, click **Mobile Subscription Self Service Portal Profile**.
        - Click **View users**.
        - Click **Site Guest User, Mobile Subscription Self Service Portal**.
        - Scroll down to the **Managed Packages** section.
        - Check if vlocity\_cmt licenses are present for the user. If not, click **Assign Licenses** and add vlocity\_cmt license.
    3. Add permissions to the guest user:
        
        - From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
        - Beside Mobile Subscription Self Service Portal, click **Builder**.
        - Click the **Settings** gear icon on the left side of the community page.
        - Under Guest User Profile, click **Mobile Subscription Self Service Portal Profile**.
        - Click **View Users**.
        - Click **Site Guest User, Mobile Subscription Self Service Portal**.
        - Add the permissions as per the Guest User on the MSM reference org. See [Multiplay Subscription Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mobile_subscription_management_personas_and_required_permission_sets_245064.htm&type=5&language=en_US).
    4. Customer Self Service Portal Users: These users are created and respective licenses and permission sets are auto-assigned at run time as part of the Customer onboarding in the MSM Guided Selling process.