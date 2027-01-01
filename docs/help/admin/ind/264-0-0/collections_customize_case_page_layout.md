---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a752f4dbc253eb594945c7e4e9f15db628099c859744784d6c96ed25d67cec6
title: Customize the Case Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_case_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_case_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc3f2c8da9bb3871af0b94ad7c77ece97ec527fc5d1afd172c97ef822489761
description: To make sure that the collections specialists can view and edit case source details and to verify that the case is correctly linked to the collection plan, add the case source field to the case information section of the case page layout.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize the Case Lightning Record Page

To make sure that the collections specialists can view and edit case source details and to verify that the case is correctly linked to the collection plan, add the case source field to the case information section of the case page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11631e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11631e68 ">To customize the Case Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11631e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p>Modify All Data
                permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for the Case object, go to Case Page Layouts.
2. Open the page layout that you want to edit.
3. On the palette, select **Fields**.
4. Drag the case source field from the object palette to the Case Information section.
5. Save your changes.