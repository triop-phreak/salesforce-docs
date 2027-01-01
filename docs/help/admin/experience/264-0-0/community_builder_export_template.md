---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d54253dade87a7ace885ef7085c6c7bc9eb7a7e6b9f69f1689d5bd6653763576
title: Export a Customized Experience Builder Template for a Lightning Bolt Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58a24cc54ac247abc1586ff9233c6701f922e43c37d075e4c810bea2a783528
description: You can customize and export an Experience Builder template to use as a base for creating Experience Builder sites. Create custom pages, layouts, and components. Export and package the template on its own or distribute it for others to use as a part of a Lightning Bolt Solution.
products:
  - Experiences
release: "264"
---
# Export a Customized Experience Builder Template for a Lightning Bolt Solution

You can customize and export an Experience Builder template to use as a base for creating Experience Builder sites. Create custom pages, layouts, and components. Export and package the template on its own or distribute it for others to use as a part of a Lightning Bolt Solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111207e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">To create a Lightning Experience Builder template, theme, or page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">Customize Application AND Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">To create a Lightning Bolt Solution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111207e70 ">Customize Application AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

If your customized template isn’t based on the latest version, you can’t export it until you update the template.

1. In Experience Builder, select **Settings** | **Developer**, and click **Export a Template**.
    
    The information that you add on this page appears in the Experience Creation wizard and helps others understand your template’s purpose and benefits.
    
    ![The Developer area](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_export1.png)
2. Add a unique template name, a publisher name, and select a category.
3. Add at least one image as the thumbnail image. The recommended image dimensions are 1260 x 820 pixels.
    
    You can add two more images that appear in the detailed description of the template.
4. Enter a summary that describes the purpose of the template.
5. Enter at least one key feature.
    
    The feature titles appear under the thumbnail in the Experience Creation wizard. The feature descriptions appear in the solution’s detailed description.
6. Click **Export**.
    
    After you export the template, it appears in the Experience Creation wizard in your org. You can then use it as a base for building new Experience Builder sites. If you package the template in a Lightning Bolt Solution and install it in another org, it appears in that org’s Experience Creation wizard.
    
    ![The Community Creation Wizard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_export3.png)
7. To distribute the template, [create a managed package](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_package.htm&release=264.0.0&type=5 "After you create a Lightning Bolt Solution, package the solution to distribute it to other users or orgs. You can upload the package to AppExchange to share or sell your solution."). Or, add the template to a Lightning Bolt Solution, and include it in the package.

To delete an exported or imported template, from Setup, in the Quick Find box, enter Digital Experiences, and then click **Templates**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- If you create an Experience Builder site in your org that’s based on an imported or exported template, you can’t delete the template.
- If you include object pages in a custom template, you can’t delete the object from your org unless you remove the template’s object pages.
- If you add subpages to an Experience Builder site in your org and export the template, the new site doesn’t have the same page hierarchy as the original. All pages in the exported site are found at the top level.

#### See Also

- [Export and Packaging Considerations for Lightning Bolt Solutions](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_considerations.htm&release=264.0.0&type=5 "Before you export and package a Lightning Bolt Solution, keep the following considerations and limitations in mind.")
- [_Second-Generation Managed Packaging Developer Guide_: Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm)
- [_First-Generation Managed Packaging Developer Guide_: Create and Upload a Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/uploading_packages.htm)