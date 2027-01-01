---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37eb18854b1f9807eb13ecd0a65b9ca23dccc67e36c8ce3db61f31f12dcddddc
title: showNavigation Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pagepattern_shownavigationattribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagepattern_shownavigationattribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca483ad8371fba51899e640f4083fa5f0c83da1fc2e2d728174e1140ad54bc29
description: "The showNavigation attribute is supported in these page patterns (within the UI contracts):"
products:
  - Consumer Goods
release: "264"
---
# showNavigation Attribute

The showNavigation attribute is supported in these page patterns (within the UI contracts):

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- SingleSectionPage
- MasterDetailSectionPage
- MultiSectionPage
- SplitScreenPage

This table describes the showNavigation attribute:.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23222e85">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23222e88">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23222e91">Values/Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23222e94">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d23222e85 ">showNavigation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23222e88 ">
              <p>Determines whether the associated page displays a navigation menu (and the
                hamburger icon) in the corresponding page header (in the mobility application). This
                attribute can have these values: true and false.</p>
              <ul>
                <li>true: The navigation menu and hamburger icon are shown.</li>

                <li>false: The navigation menu and hamburger icon are hidden.</li>

              </ul>
              <p style="margin-bottom:0;">If the showNavigation attribute isn’t used, the default value is
                true.</p>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d23222e91 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d23222e94 ">No. The default value is true. </td>

          </tr>
        </tbody>
      </table>

The showNavigation attribute and its values are auto-proposed in the XML editor of Mobility Modeler for the supported page patterns.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

- The showNavigation attribute is only relevant when you model a process navigation.
- If you set the showNavigation attribute as false in a process, its child processes with the showNavigation attribute set as true show the navigation menu (and the hamburger icon) in the mobility application.
- If you set the showNavigation attribute as false and the associated UI contract defines a Cockpit navigation, the Cockpit navigation menu is shown in the mobility application due to higher precedence.
- If you set the showNavigation attribute as true (or not used) and the associated UI contract defines a Cockpit navigation, a warning message logged for the navigation definition related conflict is shown.
- If you set the showNavigation attribute as true with no navigation related content defined in a UI contract, Framework ignores the showNavigation attribute.

## Sample Code

```
<!-- left out details for brevity -->
  <Page pagePattern="SingleSectionPage" showNavigation="false" cachable="false"> 
```