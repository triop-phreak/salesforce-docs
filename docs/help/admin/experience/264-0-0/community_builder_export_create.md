---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d856a27dfd44a4e663c3ca1e69159760b893f2109df53f9dd711453dadbd586
title: Create a Lightning Bolt Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be70ba07e7c4c1a4fc01c807ef05d202b219d3b0d23b9c49abe5df0acce71453
description: Have at least one Experience Builder template, custom app, or flow category that you want to distribute? Then you’re ready to create a Lightning Bolt Solution. With Lightning Bolt Solutions, you can combine custom Lightning apps, business process flows, and Experience Builder templates and pages in easy-to-build, distributable packages.
products:
  - Experiences
release: "264"
---
# Create a Lightning Bolt Solution

Have at least one Experience Builder template, custom app, or flow category that you want to distribute? Then you’re ready to create a Lightning Bolt Solution. With Lightning Bolt Solutions, you can combine custom Lightning apps, business process flows, and Experience Builder templates and pages in easy-to-build, distributable packages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80700e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">To create a flow category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">Customize Application </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">To create a Lightning Experience Builder template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">Customize Application AND Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">To create a Lightning Bolt Solution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80700e70 ">Customize Application AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Including an Experience Builder template in your Lightning Bolt Solution is optional. Use any template as a base to build your custom site with standard pages and components, or create custom pages, layouts, and components of your own. After you finish customizing the template, export it or one of its pages from **Settings** | **Developer** in Experience Builder.

To include flows, first create a flow category, and add the active flows that you want to export.

1. From Setup, enter Lightning Bolt Solutions in the Quick Find box, and select **Lightning Bolt Solutions**.
2. On the Details and Branding page, enter information about your solution. For example, enter your company and solution names, and list the solution’s key features. Click **Next**.
3. On the Solution Highlights page, add any combination of Experience Builder templates, flow categories, and custom apps. Click **Next**.
4. Review the Summary page, and click **Finish**.
    
    The new Lightning Bolt Solutions is now ready for distribution.

#### See Also

- [Add Flows to a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_flow_category.htm&release=264.0.0&type=5 "When you want to add flows to a Lightning Bolt Solution, group them into a flow category. Then add one or more flow categories to your solution.")
- [Export a Customized Experience Builder Template for a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_template.htm&release=264.0.0&type=5 "You can customize and export an Experience Builder template to use as a base for creating Experience Builder sites. Create custom pages, layouts, and components. Export and package the template on its own or distribute it for others to use as a part of a Lightning Bolt Solution.")
- [Export a Customized Experience Builder Page for a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_page.htm&release=264.0.0&type=5 "Export pages that you’ve customized in an Experience Builder site. Use them as a base for new pages, or package and distribute them for others to use in their sites.")
- [Package and Distribute a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_package.htm&release=264.0.0&type=5 "After you create a Lightning Bolt Solution, package the solution to distribute it to other users or orgs. You can upload the package to AppExchange to share or sell your solution.")