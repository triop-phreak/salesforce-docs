---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b00772bd7183428a618e673cfcf80ea69ca2f1dba54a2b5a16a85528a633b353
title: Create a Nested Segment for Marketing Cloud Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_create_nested.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create_nested.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b85a38825ceb18ad33f685903cd165693302dc9bee006b7b40632fb0bb23f0c8
description: A nested segment is a segment that excludes or includes at least one existing segment. You can combine segments into a nested segment by selecting at least one existing segment to use as an exclusion or inclusion.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Nested Segment for Marketing Cloud Personalization

A nested segment is a segment that excludes or includes at least one existing segment. You can combine segments into a nested segment by selecting at least one existing segment to use as an exclusion or inclusion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31923e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31923e38 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31923e38 ">A role with Segments Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
2. Click **New Segment**.
3. Enter a **Segment Name** that describes its purpose.
4. Select **Gears** from the **Select Category** dropdown.
5. Select **Audience** | **Segment** from the **Select Rule** dropdown.
6. Select **includes** or **excludes**.
7. Select one or more segments from the **Select segments** dropdown.
8. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

- **Example A**—You can create a nested segment that includes users whose favorite product is running shoes and excludes users that have purchased running shoes in the past month.
- **Example B**—You can create a nested segment that includes users that belong to your loyalty program and excludes users that haven’t logged in for one year.