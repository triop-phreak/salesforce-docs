---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58e31fa3c04fb052077b4ba538a556799c8d96dee40542fdbd9c5b6273901140
title: Gather and Verify Info About Your Insurance Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_gather_and_verify_org_info_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_gather_and_verify_org_info_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a514600e2dd44edce4f0e85cfd8f2a9feff54ec2d2ccc95649faa97de9962708
description: Before you upgrade, do some preliminary work in your current org. These tasks inform your decision about an upgrade path, and prepare you for extra steps that can apply to your upgrade.
products:
  - Insurance
release: "264"
---
# Gather and Verify Info About Your Insurance Org

Before you upgrade, do some preliminary work in your current org. These tasks inform your decision about an upgrade path, and prepare you for extra steps that can apply to your upgrade.

1. Confirm which version of packages you're using.
    
    In **Setup**, find and select Installed Packages, then note the **Version Number** of the following packages:
    
    - Vlocity Insurance
    - Vlocity Installation Assistant INS
    - vlocity\_ins\_unmanaged
2. Answer essential questions about your org.
    - What type of org do you have?
        - Dev sandbox (Dev, early QA)
            
            Doesn't have Vlocity specifics such as custom objects, fieldsets, and templates
        - Partial sandbox (QA org)
            
            Includes some Vlocity specifics such as custom objects, fieldsets, and templates
        - Full sandbox (UAT, possibly QA org)
            
            Includes all Vlocity specifics from Production without any setup required
        - Production
            
            Includes all Vlocity specifics from the previous installation
    - Is Vlocity Contract Lifecycle Management in use?
3. Find out whether your org has custom cards or templates and decide whether to maintain them or customize the new versions.
    1. From the App Launcher, find and select **Vlocity Templates**,
    2. Check the **Last Modified By ID** column value for each template.
        
        Customized cards and templates show an ID other than the original Vlocity out-of-the-box ID. After new cards and templates are installed and activated, you can customize them in the same ways. Or you can deactivate the new cards and templates and reactivate your older customized versions.
4. Verify that [Vlocity Support Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_activate_vlocity_support_processes.htm&release=264.0.0&type=5 "Before you upgrade Insurance, activate Vlocity Support Processes.") are active.
5. Verify that the [Allow Activities](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_allow_activities_on_activity_template.htm&release=264.0.0&type=5 "Before you upgrade Insurance, enable the Allow Activities setting on the Activity Template object.") option is selected on the Activity Template object.
6. Verify that the [Party.EnablePartyModel custom setting](https://help.salesforce.com/s/articleView?id=ind.insurance_verify_the_party_enablepartymodel_custom_setting.htm&release=264.0.0&type=5 "Before you upgrade managed packages, make sure the Party.EnablePartyModel custom setting exists in your org.") is in your org.

- **[Activate Vlocity Support Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_activate_vlocity_support_processes.htm&release=264.0.0&type=5)**  
    Before you upgrade Insurance, activate Vlocity Support Processes.
- **[Enable Allow Activities on Activity Template](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_allow_activities_on_activity_template.htm&release=264.0.0&type=5)**  
    Before you upgrade Insurance, enable the Allow Activities setting on the Activity Template object.
- **[Verify the Party.EnablePartyModel Custom Setting](https://help.salesforce.com/s/articleView?id=ind.insurance_verify_the_party_enablepartymodel_custom_setting.htm&release=264.0.0&type=5)**  
    Before you upgrade managed packages, make sure the Party.EnablePartyModel custom setting exists in your org.