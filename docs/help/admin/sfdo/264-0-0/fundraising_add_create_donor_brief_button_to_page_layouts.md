---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50b49fa3e33fa494e507fb46e611ddd222edf8b9a20f0dedef9d142438545077
title: Add the Create Donor Brief Button to Page Layouts in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_create_donor_brief_button_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_create_donor_brief_button_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad47f52328f09abe333947469eb0e140435d7c2b5667bb5a1109e7d7af0bc50
description: To quickly generate donor briefs, you can add the Create Donor Brief button to page layouts as either a Platform Action or as an Action Launcher button.
products:
  - Nonprofit
release: "264"
---
# Add the Create Donor Brief Button to Page Layouts in Nonprofit

To quickly generate donor briefs, you can add the Create Donor Brief button to page layouts as either a Platform Action or as an Action Launcher button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34166e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d34166e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d34166e36 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34166e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34166e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34166e81 ">To add the Create Donor Brief button to page layouts:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34166e84 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

You can add the Create Donor Brief button to the Account record page by either adding it as a platform action or as an option in the Action Launcher. Adding the button as a platform action might cause information to be duplicated with information in the Summary Card.

1. Add the option as a platform action.
    1. Edit an Account record page.
    2. In the Lightning App Builder, add the Highlights Panel to the top of the page.
    3. Save your work.
2. Add the option as an Action Launcher option.
    1. Add the donor brief flow as a Deployment for the Action Launcher Component.
        
        For more information, see [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&language=en_US).
    2. Edit an Account record page.
    3. In the Lightning App Builder, add the Action Launcher to the page.
    4. In the Action Launcher pane, set the configuration to **Action Launcher deployment**.
    5. From the Action Launcher deployment field, select the donor brief deployment.
    6. Save your work, and then activate the page, if necessary.