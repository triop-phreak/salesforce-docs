---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc02d82e52adba8f2a3ffd3cd6d70144c5aedeb70305d88258f145d85e2dc0c6
title: Setting up Salesforce Open CTI for Agent Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_setting_up_salesforce_open_cti_for_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_setting_up_salesforce_open_cti_for_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55f9cf6b9f6a2ed270e3c8505325341e7c9dab8df640a9797b5c9921516cbbf6
description: Install the Salesforce Open CTI to enable service reps to receive calls and use the Identity Verification feature in Energy and Utility Agent Console.
products:
  - Energy and Utilities
release: "264"
---
# Setting up Salesforce Open CTI for Agent Console

Install the Salesforce Open CTI to enable service reps to receive calls and use the Identity Verification feature in Energy and Utility Agent Console.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Energy and Utilities Cloud</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Service Cloud orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Deploying Salesforce Open CTI requires knowledge of Salesforce developer tools and practices. Work with an experienced developer, or consider working with a Salesforce implementation partner.

## Install Apache ANT

Apache ANT is a Java library and command-line tool for automating software build processes.

To download an install Apache ANT for Windows, first install [Chocolatey](https://chocolatey.org/install) . Then open the Windows command terminal and run this command:

```
choco install ant
```

To download and install Apache ANT for MacOS, first install [HomeBrew](https://brew.sh/). Then open the MacOS command terminal and run this command:

```
brew install ant
```

## See Also

- [Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm)
- [Add Users and a Softphone to Salesforce Call Center](https://trailhead.salesforce.com/content/learn/modules/service_call/service_call_users)

## Deploy CTI Adapter

With the CTI adapter package, you can test Open CTI for Lightning Experience.

For more information, see [Open CTI Demo Adapter](https://github.com/developerforce/open-cti-demo-adapter) documentation in GitHub.

Optionally, to integrate objects into your CTI system, see [Integrate the Engagement Objects Into Your CTI System](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/integrate_your_cti_system_with_the_engagement_objects.htm).

1. Extract the [EUC\_open-cti-demo-adapter.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUC_open-cti-demo-adapter.zip) ﬁle.
2. In the extracted folder, open the build.properties ﬁle.
3. Enter your org credentials in **sf.username**, **sf.password**, and **sf.serverurl**.
4. Open the extracted folder open-cti-demo-adapter in a terminal.
5. To deploy the CTI adapter, run this command:
    
    ```
    ant deployAll -lib ant- salesforce.jar
    ```

## Test Open CTI Softphone as a Standard User

You can test the identity verification feature of Agent Console using the Open CTI softphone package to simulate a call from a customer.

For more information about Open CTI, see [Open CTI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_cti.meta/api_cti/sforce_api_cti_intro.htm) and [Add Users and a Softphone to Salesforce Call Center](https://trailhead.salesforce.com/content/learn/modules/service_call/service_call_users).

1. From Setup, find and select **Profile**.
2. Click a user profile you want to assign as an Open CTI softphone user.
3. In the proﬁle, in Enabled Apex Class Access, click **Edit**.
4. Add **SoftphoneContactSearchController**, **SoftphoneProviderController**, and **SoftphoneProviderHelp** from the Available Apex Class column to the Enabled Apex Classes column.
5. Save your changes.
6. In the profile, in Enabled Visualforce Page Access, click **Edit**.
7. Add **demoAdapterPage** from the Available Visualforce Pages column to the Enabled Visualforce Pages column.
8. Save your changes.
9. From Setup, find and select **Users**.
10. Click a user you want to assign the call center adapter to.
11. On the User Detail page, click **Edit**.
12. In Call Center, enter Demo Call Center Adapter.
13. Save your changes.