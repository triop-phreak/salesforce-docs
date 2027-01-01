---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ef64132f17ce4a4cb84b39e36ee9c2b629a200bd92e6bd7ef123661e394bf2
title: Add the Create Donor Brief Button to Page Layouts in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_add_create_donor_brief_button_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_create_donor_brief_button_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 347b2b235a3d1b072c6125869c5e99d711b57f8878f11c5088ef247b85267c96
description: To quickly generate donor briefs, you can add the Create Donor Brief button to page layouts as either a Platform Action or as an Action Launcher button.
products:
  - Education Cloud
release: "264"
---
# Add the Create Donor Brief Button to Page Layouts in Education

To quickly generate donor briefs, you can add the Create Donor Brief button to page layouts as either a Platform Action or as an Action Launcher button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158992e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158992e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158992e36 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158992e84">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158992e87">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158992e84 ">To add the Create Donor Brief button to page layouts:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d158992e87 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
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