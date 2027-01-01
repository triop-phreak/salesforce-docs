---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd56cda7758158d2b0d44b5507eba897f1ab5eee5abc6791cc1f41ca6d3857a
title: Set Up Service Console for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_excellence_admin_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_excellence_admin_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14a0e936a158724c39f4993750ef8d0ebae9080cbea3d81604c93403b1296da3
description: Get started by enabling Service Console for Manufacturing in Setup. Assign users the appropriate permission sets to give them access to Service Console for Manufacturing and service console components. Configure the service console components to fine-tune each step in your service experience.
products:
  - Manufacturing
release: "264"
---
# Set Up Service Console for Manufacturing

Get started by enabling Service Console for Manufacturing in Setup. Assign users the appropriate permission sets to give them access to Service Console for Manufacturing and service console components. Configure the service console components to fine-tune each step in your service experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the prerequisites to use Service Console for Manufacturing.

## Record Alerts

To view Record Alerts in the console, assign users the Omnistudio Admin permission set and enable Standard Omnistudio Runtime in Omnistudio Settings page in Setup.

## Order and Asset Records

To view order and asset records in the console, ensure that the Order and Asset related lists are added to the Account object page layout.

## Timeline

To use the Timeline component in the console, enable Timeline in Setup. The preconfigured Timeline component in the console is anchored to the Contact object. To create a custom timeline anchored to other objects, configure the Timeline component included with Industries Service Excellence and add the component to the required page. To learn how, see [Timeline in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_timeline.htm&type=5&language=en_US).

## Knowledge

To use the Knowledge component in the console, you must enable Knowledge from the Knowledge Settings page in Setup and assign users the necessary permission set license, user permissions, and Knowledge object permissions. To learn more, see [Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US).

## Identity Verification

To use Identity Verification with the console, you can either use the preconfigured Identity Verification Flow for Manufacturing Service Excellence or customize the predefined flow available with Industry Service Excellence. To learn more, see [Identity Verification in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_service_identity_verification.htm&type=5&language=en_US).

## Engagement Records

To integrate computer-telephony with the Service Console for Manufacturing, configure computer-telephony integration (CTI) systems. You can set up a softphone using Service Cloud’s CTI integration, and the identity verification flow and the engagement data model work seamlessly with Service Cloud’s CTI process. Then, use the Engagement Connect APIs to configure the link between the softphone and an Engagement Interaction record. This ensures that an Engagement Interaction record is automatically created when an inbound call comes in.

To configure CTI, see [Salesforce Open CTI](https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&type=5&language=en_US).

To use the Connect APIs, see [Engagement Connect APIs](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/engagement_connect_apis.htm).

You can also configure Salesforce Voice for partner telephony (BYOT) to set up a similar call center experience. To configure BYOT, see [Set Up Salesforce Voice with Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup.htm&type=5&language=en_US).

#### See Also

- [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5 "Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.")