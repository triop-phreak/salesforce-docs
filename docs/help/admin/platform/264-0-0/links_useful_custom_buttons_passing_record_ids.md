---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f64a17effd05d2f3b74ed5fc961cb0a4480a74d35d011475f71a6a4efad48829
title: "Custom Button Example: Pass Record IDs to an External System"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_useful_custom_buttons_passing_record_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons_passing_record_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e42306197131297c4215c43681aa0ebd0ccbad17d2578abcf930ef22852129a5
description: You can use Salesforce record IDs as unique identifiers for integrating with an external system. This example creates a button that calls a Visualforce page to determine the record IDs of selected records and passes them in a URL query parameter to an external Web page called www.yourwebsitehere.com.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Button Example: Pass Record IDs to an External System

You can use Salesforce record IDs as unique identifiers for integrating with an external system. This example creates a button that calls a Visualforce page to determine the record IDs of selected records and passes them in a URL query parameter to an external Web page called www.yourwebsitehere.com.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d43422e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43422e90 ">To create or change custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43422e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create a Visualforce page that uses the GETRECORDIDS function to retrieve a list of selected records:
    
    ```html
    <script type="text/javascript">
    
    idArray = {!GETRECORDIDS($ObjectType.Account)};
    
    window.location.href="http://www.yourwebsitehere.com?array="+idArray;
    
    </script>
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Replace www.yourwebsitehere.com with your own URL.
2. Define a button for accounts with these attributes. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d43422e138-option" id="d43422e142">Display Type</th>

            <td style="vertical-align:top;" headers="d43422e138-desc d43422e142">List Button <p>Select <strong class="uicontrol">Display Checkboxes (for
                  Multi-Record Selection)</strong> so users can select multiple
                records in the list before clicking the button.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d43422e138-option" id="d43422e156">Behavior</th>

            <td style="vertical-align:top;" headers="d43422e138-desc d43422e156">Display in existing window with sidebar.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d43422e138-option" id="d43422e165">Content Source</th>

            <td style="vertical-align:top;" headers="d43422e138-desc d43422e165">Visualforce page.</td>

          </tr>
        </tbody></table>
3. Select the Visualforce page you created in the first step.
4. Add the button to the appropriate page layout or list view layout.

#### See Also

- [Custom Button and Link Samples](https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons.htm&release=264.0.0&type=5 "Use samples of custom Salesforce buttons and links to determine whether they can work for you.")