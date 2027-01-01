---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 399ea802d74c6c1d79079339e1f6762bce1a39962dc95042726d531b999dee7e
title: Install Salesforce Open CTI for Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/installing_salesforce_open_cti.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.installing_salesforce_open_cti.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e94fa3bf6369d8497245b5f4818384c756be9e18c9af8b9562a2a4addf6dbb
description: Install the Salesforce Open CTI to enable service agents to receive calls and use the Identity Verification feature in Energy and Utility Contact Console Center.
products:
  - Energy and Utilities
release: "264"
---
# Install Salesforce Open CTI for Contact Center Console

Install the Salesforce Open CTI to enable service agents to receive calls and use the Identity Verification feature in Energy and Utility Contact Console Center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Deploying Salesforce Open CTI requires knowledge of Salesforce developer tools and practices. Work with an experienced developer, or consider working a Salesforce implementation partner.

To use the Identity Verification feature, integrate the Salesforce Open CTI in your org.

- Download and configure the Open CTI demo adapter using this zip file: [EUC\_open-cti-demo-adapter.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUC_open-cti-demo-adapter.zip).
- Deploy the CTI adapter. For more information, see [Open CTI Demo Adapter](https://github.com/developerforce/open-cti-demo-adapter) documentation in GitHub.
    
    - Extract the EUC\_open-cti-demo-adapter.zip file.
    - In the extracted folder, open the build.properties file.
    - Enter your org credentials in sf.username, sf.password, and sf.serverurl.
    - Open the extracted folder open-cti-demo-adapter in a terminal.
    - To deploy the CTI adapter, run the command ant deployAll -lib ant-salesforce.jar.
- Optionally, integrate objects into your CTI system, see [Integrate the Engagement Objects Into Your CTI System](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/integrate_your_cti_system_with_the_engagement_objects.htm).

To test Open CTI Softphone as a standard user:

- Go to Setup, and locate the user profile you wish to edit.
- In the profile, find **Enabled Apex Class Access**, click **Edit** and add **SoftphoneContactSearchController**, **SoftphoneProviderController**, and **SoftphoneProviderHelper**.
- In **Enabled Visualforce Page Access**, click **Edit** and add **demoAdapterPage**.
- Save your changes.
- Next, go to Users in Setup and locate a specific user you wish to edit.
- On the User Detail page, under Permission Set Assignments, assign the **EnergyRuntimeIDVService** permission set to the user. Save your changes.
- On the User Detail page, click **Edit** and find the Call Center field. Enter and lookup Demo Call Center Adapter.
- Save your changes.

## See Also

- [Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)
- [Add Users and a Softphone to Salesforce Call Center](https://trailhead.salesforce.com/content/learn/modules/service_call/service_call_users)