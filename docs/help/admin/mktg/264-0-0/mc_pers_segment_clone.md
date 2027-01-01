---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14f13e85baa42cccee512123fe1593b2bcf124bfb49ad779f222b4dcee63d0b
title: Clone a Segment for Marketing Cloud Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d988ca44ebfbcdbe3fd544308c4c57acba1c7995c7812151f9ba001f29e58ab
description: You can clone a segment so you can reuse all or part of it in another campaign. This approach saves you time because you don't have to create an entire segment.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Clone a Segment for Marketing Cloud Personalization

You can clone a segment so you can reuse all or part of it in another campaign. This approach saves you time because you don't have to create an entire segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48539e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48539e38 ">To clone a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48539e38 ">A role with Segments Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
2. Select the segment you want to clone.
3. Click **Clone**.
4. Change the name of the existing segment to a new **Segment Name** that describes its purpose.
5. If necessary, select a category from the **Select Category** dropdown.
6. If necessary, select a rule from the **Select Rule** dropdown.
7. Configure any additional parameters.
8. Create additional rules as necessary.
9. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

As an example, suppose you want to create segments of users from specific locations who have a lifetime value of more than $1500, and have been on your site three times in the past month. Create the initial segment, clone it, and change only the location for the other segments.