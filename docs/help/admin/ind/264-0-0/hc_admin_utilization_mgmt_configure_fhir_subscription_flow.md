---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8c525257b9ac87d76cb06ed389b60550512438efc0918f0b0270e41002ea4d2
title: Clone and Configure the FHIR Subscription Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_fhir_subscription_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_fhir_subscription_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60c86e9d61b5409d4e84f03c7cd1ab16f41519e383cc3b0e005854bea0d9c7d
description: "To create a platform event when the case sub status of a care request extension record is updated, clone the FHIR Subscription: Publish Platform Event flow. Update the InteropTopicId and RecordTypeName constants in the flow to match your use case. Then, reference the flow in the Interoperbility Topic Trigger Criteria object."
products:
  - Health
release: "264"
---
# Clone and Configure the FHIR Subscription Flow

To create a platform event when the case sub status of a care request extension record is updated, clone the FHIR Subscription: Publish Platform Event flow. Update the InteropTopicId and RecordTypeName constants in the flow to match your use case. Then, reference the flow in the Interoperbility Topic Trigger Criteria object.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135271e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">To use Utilization Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">Health Cloud Utilization permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">To use FHIR Subscription:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">FHIR Subscription permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">To clone and configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135271e66 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you clone and configure the flow, create a PreAuthorization record type in the Case, Care Request, Care Request Extension, Care Request Item, and Care Request Drug objects.

1. From Setup, in the Quick Find box, enter Flows and select **Flows**.
2. Find and select the FHIR Subscription: Publish Platform Event flow.
3. To clone the flow, click **Save As New Flow**.
4. Enter the label and API name of the flow.
5. Save your work.
    
    The newly cloned flow opens in Flow Builder.
6. To open the toolbox manager, click ![Flow builder toolbox icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/flow_builder_toolbox.png).
7. Open **InteropTopicId** and update the valule to the ID of the subscribed interoperabilty topic as per your case.
8. Click **Done**.
9. In the toolbox manager, open **RecordTypeName** and update the value to the record type name of your triggering record.
10. Click **Done**.
11. Save and activate your flow.
12. From the App Launcher, find and select **Interoperability Topic Trigger Criterias.**
13. Open the interoperability topic trigger criteria associated with the subscribed interoperability topic.
14. In the Interaction Definition Version field, search and select the cloned flow.
15. Save your changes.