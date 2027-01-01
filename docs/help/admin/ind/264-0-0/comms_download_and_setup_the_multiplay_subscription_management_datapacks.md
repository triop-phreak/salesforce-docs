---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8c2d59a8814582fc4f68dcbf9340c5b9b5654ee045cf63bc6b418419e9aadb8
title: Download and Setup the Multiplay Subscription Management Datapacks (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_download_and_setup_the_multiplay_subscription_management_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_download_and_setup_the_multiplay_subscription_management_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e365b125d00250cf31ac420e72b230c9d5a3f695ffcd77309c50f80a53d339d8
description: Download the Multiplay Subscription Management datapacks from static resources in your Salesforce org.
products:
  - Communications
release: "264"
---
# Download and Setup the Multiplay Subscription Management Datapacks (Managed Package)

Download the Multiplay Subscription Management datapacks from static resources in your Salesforce org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
2. Download the Multiplay Subscription Management datapacks.
    
    - MSM\_sfdx\_datapacks
    - MSM\_Omni\_datapacks
    - MSM\_NonOmni\_datapacks
3. Create a folder named MSM\_Content in your local system.
4. Extract the MSM\_sfdx\_datapacks.zip file, and copy the salesforce\_sfdx folder to the MSM\_Content folder.
5. Extract the MSM\_Omni\_datapacks.zip file, and copy the vlocity folder and paste it in the MSM\_Content folder.
6. Navigate to the MSM\_Omni\_datapacks/.vlocity folder in your system. Copy the platform.yaml file and paste it in the MSM\_Content IDX repository folder.
7. Extract the MSM\_NonOmni\_datapacks.zip file, and copy all the vlocity subfolders to the MSM\_Content/vlocity folder.
8. Navigate to the MSM\_Content/salesforce\_sfdx/main/default/profiles folder and rename these files.
    
     
    | Existing Name | New Name |
    | --- | --- |
    | MobileSubscriptionSelfServiceCustomer.profile | Mobile Subscription Self Service Customer.profile |
    | MobileSubscriptionSelfServiceCustomer.profile-meta.xml | Mobile Subscription Self Service Customer.profile-meta.xml |
    | MobileSubscriptionSelfServicePortalProfile.profile | Mobile Subscription Self Service Portal Profile.profile |
    | MobileSubscriptionSelfServicePortalProfile.profile-meta.xml | Mobile Subscription Self Service Portal Profile.profile-meta.xml |
9. Navigate to the MSM\_Content/salesforce\_sfdx/main/default/networks folder and rename these files:
    
     
    | Existing Name | New Name |
    | --- | --- |
    | MobileSubscriptionSelfServicePortal.network | Mobile Subscription Self Service Portal.network |
    | MobileSubscriptionSelfServicePortal.network-meta.xml | Mobile Subscription Self Service Portal.network-meta.xml |
10. In your MSM\_Content folder, create an sfdx-project.json file and copy this script.
    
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
        "sourceApiVersion": "50.0"
    }
    ```

## Prepare Multiplay Subscription Management Components for OS Enabled Orgs

If you’re migrating the datapacks to an OmniStudio enabled org, rename all the Vlocity cards as FlexCards.

If you’re migrating the datapacks to an OmniStudio disabled org, skip this section.

1. Navigate to the MSM\_Omni\_datapacks/salesforce\_sfdx/main/default/flexipages folder in your local system. Copy the files from here and replace them in the MSM\_Content/salesforce\_sfdx/main/default/flexipages.
2. Install IDX Build Tool by running the npm [install global vlocity](https://github.com/vlocityinc/vlocity_build#install-or-update-vlocity-build-through-npm) command.
3. Take the latest Node Version.
4. Enable these settings in Salesforce org:
    1. From Setup, in the Quick Find box, enter Omni Interaction, and then select **Omni Interaction**.
    2. For Metadata Enabled, disable the package runtime.
5. Authorize your Salesforce org from CLI using [External Ids and Global Keys](https://github.com/vlocityinc/vlocity_build#external-ids-and-global-keys).
6. Open CLI and navigate to MSM\_Content. Run this command on the local data.
    
    ```
    vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml validateLocalData --fixLocalGlobalKeys
    ```
7. Rename all the Vlocity cards as FlexCards.
    1. Open your Terminal application, and go to the MSM\_Content folder.
    2. Run the `mv vlocity/VlocityCard vlocity/FlexCard` command.
    3. In the MSM\_Content folder, create an `updateFlexCard.sh` file and copy this script.
        
        ```
        cd vlocity/FlexCard
        sed -i -e 's/"VlocityRecordSObjectType": "%vlocity_namespace%__VlocityCard__c"/"VlocityRecordSObjectType": "OmniUiCard"/g' **/*.json
        sed -i -e 's/"VlocityRecordSourceKey": "%vlocity_namespace%__VlocityCard__c/"VlocityRecordSourceKey": "OmniUiCard/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Version__c"/"VersionNumber"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Definition__c"/"PropertySetConfig"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Description__c"/"Description"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__IsChildCard__c": true/"OmniUiCardType": "Child"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__GlobalKey__c"/"OmniUiCardKey"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Author__c"/"AuthorName"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Styles__c"/"StylingConfiguration"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__SampleData__c"/"SampleDataSourceResponse"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Datasource__c"/"DataSourceConfig"/g' **/*.json
        rm **/*.json-e
        ```
    4. Run the `sh updateFlexCard.sh` command.
        
        If you get a permission error while running this command, run the `$ sudo sh updateFlexCard.sh` script as a superuser.