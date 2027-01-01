---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd9f0eb2c99b348fb7beae3f9c7fd4681f7a4241cce2bb7117130415e6a4ebf0
title: Sort Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_sortfields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_sortfields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e285f0fb0e82516726b0fffcf4cc395e9a7d695c605dd3300dac3e39a151fa12
description: You can arrange picklist values in a specific order or sort them alphabetically.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Sort Picklists

You can arrange picklist values in a specific order or sort them alphabetically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196353e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196353e64 ">To sort picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196353e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the picklist field’s object, go to Fields.
    
    - For custom task or event fields, go to the object management settings for Activities.
    - For standard task fields, go to the object management settings for Tasks. For standard event fields, go to the object management settings for Events.
    - For Knowledge validation status picklists, from Setup, in the Quick Find box, enter Validation Statuses, and then select **Validation Statuses**.
2. Click the name of the picklist to update.
3. Click **Reorder**.
4. Use the arrows to arrange the field in the proper sequence.
5. Select a default value if desired.
6. To alphabetize the entries for users on edit pages, check **Sort values alphabetically...**.
7. Save your changes.

On record edit and detail pages and in reports, picklist and multi-select picklist fields can include inactive values. These inactive values are sorted last, unless you choose alphabetical sorting. In that case, all values are sorted alphabetically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note For English locale users, hyphens and spaces in picklist values are ignored when picklists are sorted alphabetically. To view values in a different order, use manual sorting.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")