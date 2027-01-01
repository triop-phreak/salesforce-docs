---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d94eacb54c0f8d8664f6306c0b5b830d42c0ead381958a7ec108234acf77910
title: "Custom Button Example: Clone Records"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_useful_custom_buttons_clone_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons_clone_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbca5eb5bc5409fc7042180a633eb1e7015593825b1c0a4012e5f58dcddbd47b
description: The clone button is available for most standard objects. When a clone button is not available by default for a standard or custom object, you can create a custom clone button or link. This example creates a button that passes the field values of the record you’re on to a record create page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Button Example: Clone Records

The clone button is available for most standard objects. When a clone button is not available by default for a standard or custom object, you can create a custom clone button or link. This example creates a button that passes the field values of the record you’re on to a record create page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18023e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18023e61 ">To create or change custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18023e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Define a button with these attributes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d18023e87-option" id="d18023e91">Display Type</th><td style="vertical-align:top;" headers="d18023e87-desc d18023e91">Detail Page Button</td></tr><tr class=""><th style="vertical-align:top;" headers="d18023e87-option" id="d18023e100">Behavior</th><td style="vertical-align:top;" headers="d18023e87-desc d18023e100">Display in new window</td></tr><tr class=""><th style="vertical-align:top;" headers="d18023e87-option" id="d18023e109">Content Source</th><td style="vertical-align:top;" headers="d18023e87-desc d18023e109">URL</td></tr></tbody></table>
    
    Use this sample formula to create a clone button for the Task object.
    
    ```
    /{!Task.Id}/e?clone=1
    ```
    
    To create a clone button for other objects, replace `Task` in the formula with the API name of the object.
2. Add the button to the appropriate page layout.

#### See Also

- [Custom Button and Link Samples](https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons.htm&release=264.0.0&type=5 "Use samples of custom Salesforce buttons and links to determine whether they can work for you.")