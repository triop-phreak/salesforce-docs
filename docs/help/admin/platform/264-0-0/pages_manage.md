---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bb6f2c73073302842da96166eb426b1a43d09d8c7ad781549cbb5e5d341269
title: Manage Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f107061459fb9989bf47bf6fca9a8eeb31a4647e9b53398e51434293b32945d
description: After creating Visualforce pages, you can customize, edit, and delete them.
products:
  - Salesforce Platform
release: "264"
---
# Manage Visualforce Pages

After creating Visualforce pages, you can customize, edit, and delete them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22431e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22431e82 ">To create and edit Visualforce pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22431e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Visualforce Pages in the Quick Find box.
2. Select **Visualforce Pages** to display the Pages list page, which shows all the Visualforce pages defined for your organization

From the Pages list page, you can:

- Click **New** to define a new Visualforce page.
- Click a page name to display detailed information about the page, including its label and Visualforce markup.
- Click **Edit** next to a page name to modify the page’s name, label, or Visualforce markup. A ![Managed - Installed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/icoManagedInstalled.gif) icon indicates that a Visualforce page is in an installed managed package. You can’t edit or delete a Visualforce page in a managed package.
- Click **Del** to remove a page.
- Click **Security** to manage the security for the page.
- Click the Preview button (![Launch](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/launch.jpg)) to open the page in a new window.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note The namespace prefix is added to Apex classes and triggers, Visualforce components and pages, brand templates, folders, s-controls, static resources, web links, and custom report types if they are included in a managed package. However, if you don't have customize application permissions, the namespace prefix field is not displayed for brand templates, folders, and custom report types.