---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b87bc14a583a04d50a860232dc3695bd1089ccd74e6bc5141ca4b0449dbaa6
title: Package and Distribute a Lightning Bolt Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82fabb241f5f28509aaf14f0e0c53d33190c669dc22f4c331184a1fe96bc9bfd
description: After you create a Lightning Bolt Solution, package the solution to distribute it to other users or orgs. You can upload the package to AppExchange to share or sell your solution.
products:
  - Experiences
release: "264"
---
# Package and Distribute a Lightning Bolt Solution

After you create a Lightning Bolt Solution, package the solution to distribute it to other users or orgs. You can upload the package to AppExchange to share or sell your solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60227e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="community_builder_export_package__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">To create and upload packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60227e70 ">Create AppExchange Packages AND Upload AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

A package is a container for something as small as an individual component or as large as a set of related apps. Packages come in two forms—managed and unmanaged. We recommend using only managed packages to avoid naming conflicts with other packages in your customer’s org or your own. To create a managed package, use a Developer Edition org.

1. From Setup, enter Package in the Quick Find box, and then click **Package Manager**.
2. To package a Lightning Bolt Solution, select **Lightning Bolt Solution** as the component type, and select your solution. To package a standalone Experience Builder template, theme, or page, select **Lightning Community Template**, **Lightning Community Theme**, or **Lightning Page**, respectively, as the component type to add.
    
    All supported dependencies are included.
    
    ![Adding a Lightning Bolt Solution to a package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_export2.png)
3. Upload the package. Then distribute it on AppExchange, or share the link privately with your clients, customers, or partners.

#### See Also

- [Create a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_create.htm&release=264.0.0&type=5 "Have at least one Experience Builder template, custom app, or flow category that you want to distribute? Then you’re ready to create a Lightning Bolt Solution. With Lightning Bolt Solutions, you can combine custom Lightning apps, business process flows, and Experience Builder templates and pages in easy-to-build, distributable packages.")
- [_First-Generation Managed Packaging Developer Guide_: First-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/sharing_apps.htm)
- [_First-Generation Managed Packaging Developer Guide_: Create and Upload a Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/uploading_packages.htm)
- [_ISVforce Guide_: Publish Your Solution on the AppExchange](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/packaging_distributing.htm)