---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3898403da14551652a0d6667f9dee0a9e6dfa55a44b78b8417ff0a9cc0d9cec1
title: Set Up Journey Builder for Segment Exports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_export_marketing_cloud_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36c348a1b2d89216518c0f8c0edf4fd73bd4ad1380239523c41a56b5a09b902
description: To support exporting Personalization segments to Journey Builder, perform setup tasks in Journey Builder for Marketing Cloud Engagement.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Set Up Journey Builder for Segment Exports

To support exporting Personalization segments to Journey Builder, perform setup tasks in Journey Builder for Marketing Cloud Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12014e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12014e38 ">To set up Marketing Cloud Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12014e38 ">A role with Administrator permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12014e38 ">To set up Journey Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12014e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. Log in to Engagement.
2. Select **Audience Builder** | **Contact Builder** from the menu bar.
3. Create a sendable data extension. For more information, see [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&language=en_US).
4. Configure the **ContactKey field:**
    1. Select **Text** as the data type.
    2. If you’re going to set the journey to No Re-entry, select **Primary Key**. If you’re going to set the journey to Re-entry anytime or Re-entry only after exiting, select **Require**.
5. Specify an **EmailAddress**:
    1. Select **Email Address** as the data type.
    2. Select **Not Required**.
6. Define the **SegmentName**:
    1. Select **Text** as the data type.
    2. Select **Not required**.
7. Map SubscriberKey to ContactKey.
8. Open Journey Builder.
9. Create a Journey Builder event definition and map it to the data extension you created.
10. Create a journey with an API entry source using the event definition. For more information, see [Admit Contacts Via API](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_admit_contacts_via_api.htm&language=en_US).
11. Add additional activities to the journey. For more information, see [Message Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_message_activities.htm&language=en_US).
12. Save, validate, and publish the journey.

#### See Also

- [Set Up Identity Types for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_identity_type.htm&release=264.0.0&type=5 "You must set up the identity types in the Personalization system to support exporting Personalization segments to Journey Builder.")