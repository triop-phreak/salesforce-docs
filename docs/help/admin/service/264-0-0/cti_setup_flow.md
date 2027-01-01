---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a8f081073061e10d7b93324f271bbe47d79fb4a18653c3f8551f7a1070f15ee
title: Set Up Your Third-Party Phone in Salesforce with a Guided Setup Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_setup_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_setup_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98979833ef605713f3ea6e54ddf5442c78d9f052644046010125d1acb3208c89
description: Painlessly connect your third-party phone implementation to Salesforce with a quick guided setup flow. Tell us who your provider is, and we install the correct AppExchange package to make it happen. Then, connect to your provider and select your phone users in Salesforce. Supported for Amazon Connect, b+s Connects for Cisco, Five9, and NewVoiceMedia. For other third-party phone providers, see your vendor's documentation for setup instructions.
products:
  - Service Cloud
release: "264"
---
# Set Up Your Third-Party Phone in Salesforce with a Guided Setup Flow

Painlessly connect your third-party phone implementation to Salesforce with a quick guided setup flow. Tell us who your provider is, and we install the correct AppExchange package to make it happen. Then, connect to your provider and select your phone users in Salesforce. Supported for Amazon Connect, b+s Connects for Cisco, Five9, and NewVoiceMedia. For other third-party phone providers, see your vendor's documentation for setup instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12994e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12994e58 ">To manage call centers, call center users, call center directories, and SoftPhone
            layouts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12994e58 ">Manage Call Centers </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Agentforce Service orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

The phone support setup flow is the fastest and easiest way to connect your third-party phone to Salesforce. When you complete the flow, the users you selected in the flow can make and take calls in the Service Console app alongside their other work.

## Where to Access the Setup Flow

This flow is available from Service Setup in Lightning Experience. You can get to Service Setup by clicking the gear icon and selecting Service Setup.

In Service Setup, you can find recommended setup flows, content, and tips based on what you’ve set up already. If you don’t see the setup flow you’re looking for, you can click View All to see the full list.

Select the tile to launch the flow.

## What Does This Flow Do?

In this setup flow, we walk you through:

- Selecting your third-party phone provider
- Installing the necessary AppExchange package
- Connecting your third-party phone to Salesforce
- Selecting the users who can use the phone in Salesforce

- Install and Deploy a Managed Package
    
    We install a managed package from AppExchange that integrates your third-party product with Salesforce.
- Create a Call Center Definition File
    
    The definition file is an XML file that specifies some settings that help define a call center in Salesforce for a particular third-party CTI system. We create one and set some of the values based on what you enter during the flow, then import it into Salesforce for you.
- Add the Phone Utility to Your Console
    
    We add the phone utility to the default Lightning Service Console app. You can add it to other console apps using the App Manager.
- Add Selected Users to Your Call Center
    
    To make sure that your team has access to the phone, we associate the users you select during the flow to your call center. As long as your users have access to a console or standard navigation app with the CTI Softphone object added, they can use the phone.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)
    
    Note Users can’t be added to more than one softphone or phone product. Selecting a user in this setup flow overrides their existing phone assignment (if they have one).

We also turn on several things in the background during the setup flow.