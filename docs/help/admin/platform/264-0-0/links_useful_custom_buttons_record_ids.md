---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd282bb65c93854720a8c8397ce2a6e9cf2f6f14a13daab167917a749a199ea
title: "Custom Button Example: Get Record IDs"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_useful_custom_buttons_record_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons_record_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fb78e6ccad916126c487862283ae0ca78dc0134787aee8fe588fb1df381c30f
description: This example creates a button that opens a window listing record IDs for user selected records. Getting record IDs is useful when testing to ensure that you have the correct records before processing them further.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Button Example: Get Record IDs

This example creates a button that opens a window listing record IDs for user selected records. Getting record IDs is useful when testing to ensure that you have the correct records before processing them further.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Custom buttons and links are available in: <strong>All</strong> Editions</p>
              <p style="margin-bottom:0;">Visualforce
                pages and s-controls are available in: <strong>Contact Manager</strong>, <strong>Group</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Define a button with these attributes. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d204765e83-option" id="d204765e87">Display Type</th>

            <td style="vertical-align:top;" headers="d204765e83-desc d204765e87">List Button<p>Select <strong class="uicontrol">Display Checkboxes (for Multi-Record
                  Selection)</strong> so users can select multiple records in
                the list before clicking the button.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d204765e83-option" id="d204765e101">Behavior</th>

            <td style="vertical-align:top;" headers="d204765e83-desc d204765e101">Execute JavaScript</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d204765e83-option" id="d204765e110">Content Source</th>

            <td style="vertical-align:top;" headers="d204765e83-desc d204765e110">OnClick JavaScript</td>

          </tr>
        </tbody></table>
    
    Use this sample code. This example is for contacts. Change the object type for a different type of record.
    
    ```javascript
    idArray = {!GETRECORDIDS($ObjectType.Contact)};
    alert("The Ids you have selected are: "+idArray);
    ```
2. Add the button to the appropriate related list on a page layout or list view layout.

#### See Also

- [Custom Button and Link Samples](https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons.htm&release=264.0.0&type=5 "Use samples of custom Salesforce buttons and links to determine whether they can work for you.")