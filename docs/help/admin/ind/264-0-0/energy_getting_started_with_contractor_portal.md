---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89fc8454f0c8034165a05196acbf629a31294cf8e73e3ca94622046ec7b0657
title: Set Up Energy & Utilities Contractor Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_getting_started_with_contractor_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_getting_started_with_contractor_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c32d46a3f8de548a276716b9996a2edc2d2b9f71a13365a819112d81177baff3
description: Grant permissions, deploy components, and enable an Experience Cloud site for the Energy & Utilities Contractor Portal.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Energy & Utilities Contractor Portal

Grant permissions, deploy components, and enable an Experience Cloud site for the Energy & Utilities Contractor Portal.

Contractor Portal is delivered as an Experience Cloud template that you can configure to for your contractors. This setup guide instructs you on where to find the template, how to copy it into your org, and how to customize it for your specific needs. You can optionally set up sample data to test the features of Contractor Portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Contractor Portal is available only for the orgs that use Standard OmniStudio Content and Runtime. For more information, see [Communications, Media, and Energy (CME) Support for OmniStudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&language=en_US). In Setup, under OmniStudio Settings, if Managed Package Runtime is turned off, then your org is using Standard OmniStudio Content and Runtime.

After you set up the Contractor Portal template, you can configure the site according to your business requirements. See [Customize Contractor Portal](https://help.salesforce.com/s/articleView?id=ind.energy_configuring_contractor_portal.htm&release=264.0.0&type=5 "Configure Contractor Portal to provide a quality, branded experience for your customers.").

To use Contractor Portal, these add-on licenses must be provisioned in your org:

- EAndUCloudPCAddOn
- BRECommunityAddOn
- ContractMgmtIndCmePCAddOn
- OmnistudioRuntimeCCAddOn

To set up Contractor Portal in Energy & Utilities, complete each of these tasks:

- **[Enable Features for Contractor Portal](https://help.salesforce.com/s/articleView?id=ind.energy_enable_org_features_for_contractor_portal.htm&release=264.0.0&type=5)**  
    Enable Program and Benefit Management settings for the Energy & Utilities Contractor Portal, and allow users to relate a contact to multiple accounts.
- **[Create Program Manager Role for Clean Energy Program Management](https://help.salesforce.com/s/articleView?id=ind.energy_create_program_manager_role.htm&release=264.0.0&type=5)**  
    Create a program manager role and assign the role to users who manage programs and need to create contractor users.
- **[Clone the Partner Community Profile](https://help.salesforce.com/s/articleView?id=ind.energy_clone_the_partner_community_profile.htm&release=264.0.0&type=5)**  
    Create a custom profile for the contractor by cloning the partner community profile and assigning additional permissions.
- **[Create a Contractor Portal Site](https://help.salesforce.com/s/articleView?id=ind.energy_create_a_contractor_portal_from_the_template.htm&release=264.0.0&type=5)**  
    Before you can configure your Contractor Portal, create a Contractor Portal site. Energy & Utilities Cloud provides a template for the Contractor Portal site to get you started.
- **[Set up Partner Accounts and Contractor Users](https://help.salesforce.com/s/articleView?id=ind.energy_create_contractor_users_cp.htm&release=264.0.0&type=5)**  
    Set up Partner Accounts and Contractor Users access to the Contractor Portal.
- **[Set Up Sharing Settings for Contractor User Profile](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_sharing_settings_for_contractor_user_profile.htm&release=264.0.0&type=5)**  
    Set up sharing settings so that Contractor Users can access the required objects.
- **[Configure Workspaces and Publish Contractor Portal Site](https://help.salesforce.com/s/articleView?id=ind.energy_publish_contractor_portal_site.htm&release=264.0.0&type=5)**  
    Set up workspaces to allow only contractors to access and publish the Contractor Portal site. Publishing an Experience Builder site for the first time makes the site URL live and enables the login access for site members.
- **[Deploy Metadata for Contractor Portal](https://help.salesforce.com/s/articleView?id=ind.energy_download_salesforce_datapacks_for_contractor_portal.htm&release=264.0.0&type=5)**  
    Download the Contractor Portal SFDX metadata, and deploy them to your Salesforce org.
- **[Set Up Optional Sample Data for Contractor Portal](https://help.salesforce.com/s/articleView?id=ind.energy_cp_set_up_sample_data.htm&release=264.0.0&type=5)**  
    To test the features of Contractor Portal with test data, you can deploy this sample data to your org.
- **[Consider Updating Sharing Settings for Contractor Portal](https://help.salesforce.com/s/articleView?id=ind.energy_set_organization_wide_sharing_defaults_cp.htm&release=264.0.0&type=5)**  
    Consider updating your sharing settings to grant access to the objects used by Contractor Portal.