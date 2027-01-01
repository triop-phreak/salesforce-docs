---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff228457de35a0fd40b76f7d4b93e4c0557e62c80c888fbadca68113782df914
title: Create a Segment Based on Third-Party Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_create_third_party_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create_third_party_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0aa68133a3ae93b0d336b38115bdf9f407d3413e89d84952f481f8a8bffd3d8
description: Create segments for your campaigns using any third-party integrations you have set up within the Personalization system.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Segment Based on Third-Party Integrations

Create segments for your campaigns using any third-party integrations you have set up within the Personalization system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70428e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70428e38 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70428e38 ">A role with Segments Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

This category is available only if you have a first-class third-party email provider syncing with the Personalization system.

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
2. Click **New Segment**.
3. Enter a **Segment Name** that describes its purpose.
4. Select **Thirdparty** from the **Select Category** dropdown.
5. The **External ID** option appears in the **Select Rule** dropdown.
6. Select **has** or **does not have**.
7. Select the third-party integration product.
8. Click **Save**.