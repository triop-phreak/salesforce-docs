---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39bb02667abf4406c03753fb243f23ace4df3e4f4e4e99499606fcfdd6430f2d
title: Customize the Help Menu in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customhelp_lexhelpmenu.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customhelp_lexhelpmenu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61444e266ce62d274c2db3f8ebb37caacc0f93a4b6aab77afceced92a850229f
description: The question mark icon in the global header opens a menu of Salesforce resources. Supplement these links by adding a global section with links to your own content. There’s only one custom Help Menu section per org and it appears at the top of the Help Menu.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Customize the Help Menu in Lightning Experience

The question mark icon in the global header opens a menu of Salesforce resources. Supplement these links by adding a global section with links to your own content. There’s only one custom Help Menu section per org and it appears at the top of the Help Menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102833e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102833e79 ">To create custom help:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102833e79 ">Customize Application OR Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note To create an improved and more robust learning experience for your users, check out [Guidance Center](https://help.salesforce.com/s/articleView?id=platform.admin_guidancecenter_setup.htm&release=264.0.0&type=5 "To add your own learning items in the Guidance Center, assign content with Learning Paths. Or, optionally hide Learning Home or Salesforce suggestions.").

1. From Setup in Lightning Experience, in the Quick Find box, enter Help Menu, and then select **Help Menu**.
2. Enter a title for the custom section. Salesforce recommends naming the section so that users understand that the resources are custom help for your org or company. For example, Acme Company Help. Labels aren’t translated and appear as you entered them.
3. ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip List the most important resources first. Only the first two resources are shown in each section. Users can view all resources by clicking the section name or the arrow.
    
    Add labels and URLs for the resources. You can add up to 30 resources. Items are listed in the Help Menu in the order that they appear on the setup page.
4. Save your changes.
5. Turn on **Customize the Help Menu**.

If you find that some sections of the Help Menu aren’t working for your users, simply hide them. Under Salesforce Help Content, turn off the links that you want to hide. As an admin with the Customize Application or Modify All Data user permission, you always see all resources, including a link to the release notes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important If you install a package with custom Help Menu resources, they don't appear in your Help Menu Setup page or in the Help Menu user interface. To add resources per the package suggestions, use the [CustomHelpMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customhelpmenuitem.htm) and [CustomHelpMenuSection](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customhelpmenusection.htm) SOAP API objects to view the information contained in the package. Then manually add any resources to the Help Menu Setup page.

The Help Menu isn’t supported in the Salesforce mobile app.