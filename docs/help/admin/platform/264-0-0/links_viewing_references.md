---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dac2cd0258764711723588aa09e80995a22540492180ef58eea374a68da7891
title: Viewing References to Salesforce Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_viewing_references.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_viewing_references.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ec4c6adad07c34011040ead4fda61eb7fcc80d4968273751e9a230f29c3562d
description: View a list of all the areas in Salesforce that reference a component. For example, view the custom links, custom buttons, or page layouts that reference another component, such as a Visualforce page or static resource.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Viewing References to Salesforce Components

View a list of all the areas in Salesforce that reference a component. For example, view the custom links, custom buttons, or page layouts that reference another component, such as a Visualforce page or static resource.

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
            <p style="margin-bottom:0;">Visualforce pages and
              custom components available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177038e85">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">To create or change custom buttons or links:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">To create, edit, and delete Visualforce pages and custom components:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">To clone, edit, or delete static resources:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177038e85 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

To view a list of areas in Salesforce that reference a component, click **Where is this used?** from the component’s detail page. Salesforce lists the type of component that references the component and the label for that component. Click any item in the list to view it directly.

#### See Also

- [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5 "Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.")