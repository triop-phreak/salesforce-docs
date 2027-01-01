---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2ad07c3396a8953c666566b020274fd1f9332ec30c00d1c693d95407b638790
title: Set Up Identity Types for Segment Exports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_export_identity_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_identity_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba3b22a7e61cf965a615f3141b9242ac665a963fbcd736a9af7e9ea71e89b4f
description: You must set up the identity types in the Personalization system to support exporting Personalization segments to Journey Builder.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Set Up Identity Types for Segment Exports

You must set up the identity types in the Personalization system to support exporting Personalization segments to Journey Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24605e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24605e38 ">To create identity types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24605e38 ">A role with Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Settings** | **Identity Types**.
2. Check the list of identity types for the Marketing Cloud Engagement contact key and email address identity types.
3. If the identities exist, you don’t need to do anything. If they don’t exist, click **Add New Record**.
4. For the contact key identity type:
    1. Enter “sfmcContactKey” in the **ID** field.
    2. Enter “Marketing Cloud Engagement contact key” in the **Label** field.
    3. Select **Identity Namespace** from the **Uniqueness** dropdown.
    4. Select **false** from the **Case-Sensitive** dropdown.
    5. Click the checkmark icon.
5. Click **Add New Record**.
6. For the email address identity type:
    1. Enter “emailAddress” as the **ID** field.
    2. Enter “Email Address” in the **Label** field.
    3. Select **Identity Namespace** from the **Uniqueness** dropdown.
    4. Select **false** from the **Case-Sensitive** dropdown.
    5. Click the checkmark icon.

#### See Also

- [Set Up Journey Builder for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_journey_builder.htm&release=264.0.0&type=5 "To support exporting Personalization segments to Journey Builder, perform setup tasks in Journey Builder for Marketing Cloud Engagement.")