---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e124f1f649f13cefce31794c13bfd35c347da2dea20d6e6823f90a0c7e62c1f6
title: FHIR Subscription for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_fhir_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_fhir_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0fc0b1a1788365c61a3cefb2990a1e005469cf35ccd4fccdc6e84fab8ff66bc
description: Use the FHIR subscription framework to send subscribers timely notifications of event changes. Publish the topics or events that are available for subscription so that clients can subscribe by providing their endpoints.
products:
  - Health
release: "264"
---
# FHIR Subscription for Utilization Management

Use the FHIR subscription framework to send subscribers timely notifications of event changes. Publish the topics or events that are available for subscription so that clients can subscribe by providing their endpoints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Publishers can use the FHIR Subscription data model to store subscription topics, subscriber details, the filters and parameters applied to a subscription, and other subscription details. When the event change occurs, it triggers a notification and a platform event is created as an Interoperability Topic Subscription Event record. Then, Mulesoft sends the notification to the subscriber’s endpoint. To learn more about the Mulesoft integration, see [FHIR Subscription for Utilization Management](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#fhir-subscription-for-utilization-management).

Utilization Management has the prebuilt FHIR Subscription: Publish Platform Event flow which can be cloned and configured for your use case. With this flow, payer organizations can notify providers when the status of their submitted care request is updated from Pending Review to More Information Required. The provider receives notifications of the update in real time, enabling them to take timely actions to deliver patient care.

You can configure your own implementation to trigger the platform event and send notifications to subscribers as per your business needs.

- **[Prepare to Use FHIR Subscription for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_fhir_subscription_prepare.htm&release=264.0.0&type=5)**  
    To use FHIR Subscription for Utilization Management, assign the required permisison sets and enable the feature in Setup.
- **[Clone and Configure the FHIR Subscription Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_fhir_subscription_flow.htm&release=264.0.0&type=5)**  
    To create a platform event when the case sub status of a care request extension record is updated, clone the FHIR Subscription: Publish Platform Event flow. Update the InteropTopicId and RecordTypeName constants in the flow to match your use case. Then, reference the flow in the Interoperbility Topic Trigger Criteria object.

#### See Also

- [_Salesforce Developer Guide_: FHIR Subscription](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_fhir_subscription_data_model.htm)