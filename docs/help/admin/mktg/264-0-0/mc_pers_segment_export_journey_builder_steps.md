---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4dd7653e9b3fd82f672c227813f6c1e0874cce42247a78f3462f079c9a0a698
title: Steps to Export a Segment to Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_export_journey_builder_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_journey_builder_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d72a15ea3b20298dd48cdb2bcd20bf4ea62d14934b7f80363806453297cf020e
description: Complete these steps to export a segment to Journey Builder.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Steps to Export a Segment to Journey Builder

Complete these steps to export a segment to Journey Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18193e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18193e38 ">To export a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18193e38 ">A role with Segments Create/Edit and Bulk Event Export
              permissions</td>

          </tr>
        </tbody>
      </table>

Before you can export a segment to Journey Builder, you must perform these integration tasks:

- [Set Up Journey Builder for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_journey_builder.htm&release=264.0.0&type=5 "To support exporting Personalization segments to Journey Builder, perform setup tasks in Journey Builder for Marketing Cloud Engagement.")
- [Set Up Identity Types for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_identity_type.htm&release=264.0.0&type=5 "You must set up the identity types in the Personalization system to support exporting Personalization segments to Journey Builder.")

The Journey Builder segment listener doesn’t support segments that calculate on a daily basis, such as "Shoppers who didn’t purchase in the last day." The segment must include an action that users complete for membership. If that action occurs before the ETL feed populates the attribute, the Personalization system doesn’t add the segment user to Journey Builder.

For example, consider a segment that includes "attribute: favorite color = blue" and "did action X today." If the feed runs at 3 AM and populates the attribute for a user, when the user completes the action later that day, they join the segment and the Personalization system sends it to Journey Builder. However, if the feed runs at 7 PM and populates the attribute for a user who completed the action earlier that day, the user joins the segment, but the Personalization system doesn’t send it to Journey Builder.

1. From the main navigation, select **User Segments** | **User Segments**.
2. Double-click the segment you want to export.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you’re creating a segment, you must save it before performing the next steps.
3. Click the **Setup** tab.
4. Select **Sync to Other Systems** | **AddToJourneyBuilderOnJoin**.
    
    The **Segment Sync Setup** dialog that appears.
5. Select your journey entry source from the **Journey API Event** dropdown.
6. Select a Contact Key identifier that contains the appropriate consent information in Marketing Cloud Engagement.
    
    It's recommended that you use the Engagement contact key as this identifier.
7. From the **Email Address** dropdown, select an identifier.
8. Select **Enable**.
9. Click **Save**.
10. In **User Segments**, click **Save** to save any segment changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

You can create a segment of users who view your product more than three times in a week, then trigger a journey for users that join that segment. Or you can trigger a journey for users that sign up for a webinar.