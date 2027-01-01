---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf18a4c5a75297126160538a63f641f86677831dda4e06d21933bf37058063b4
title: Add the ARC Relationship Graph Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_actionable_relationship_center_add_the_arc_lightning_app_builder_component_to_a_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_center_add_the_arc_lightning_app_builder_component_to_a_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c02fb9ced2767ee8627e12c4df5bd7c96ec5cc960d69d32af1d966a65d2446b8
description: Help users view an ARC graph on the anchor node object’s record page by dragging the ARC Relationship Graph Lightning App Builder component onto an editable part of the page.
products:
  - Health
release: "264"
---
# Add the ARC Relationship Graph Component to a Record Page

Help users view an ARC graph on the anchor node object’s record page by dragging the ARC Relationship Graph Lightning App Builder component onto an editable part of the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55427e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55427e66 ">To enable relationship groups and configure the Lightning App Builder
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55427e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55427e66 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55427e66 ">
              <p>“View All Records” and “Modify All Records” on the objects rendered in the
                graph </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the object that represents the anchor node.
2. Select a record, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/gear_icon.png), and then click **Edit Page**.
3. In Lightning App Builder, from the Standard list of components, drag the ARC Relationship Graph component onto an editable part of the page.
4. In the Properties pane, in Graph Name, select the graph type you created.
5. Activate the page as Org Default, App Default, or App, Record Type, and Profile depending on your requirements.
6. Save your changes.