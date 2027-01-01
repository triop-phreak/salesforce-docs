---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a0b7c1626ecd47439fda9ab0f67e1d74c7f2ac90a5fab5edef16c0bdbda1eb
title: Export a Customized Experience Builder Page for a Lightning Bolt Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae36b3d47e528db6a24e4bc3c5e8dae389665fd478d8a7240ea889b8806a0c14
description: Export pages that you’ve customized in an Experience Builder site. Use them as a base for new pages, or package and distribute them for others to use in their sites.
products:
  - Experiences
release: "264"
---
# Export a Customized Experience Builder Page for a Lightning Bolt Solution

Export pages that you’ve customized in an Experience Builder site. Use them as a base for new pages, or package and distribute them for others to use in their sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50067e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">To create a Lightning Experience Builder template, theme, or page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">Customize Application AND Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">To create a Lightning Bolt Solution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50067e70 ">Customize Application AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, select **Settings** | **Developer**, and click **Export a Page**.
    
    ![The Developer area](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_export4.png)
2. Select the page to export.
3. Click **Export**.
    
    After you export a page, it appears in the New Page dialog box in all the Experience Builder sites in your org. If you package the page and install it in another org, it appears in that org’s New Page dialog box. A newly installed page is highlighted as New for 30 days.
    
    ![New Page dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_add_page2.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note If the site already has an object page for an object, the exported object page doesn’t appear as a page to export option in the New Page dialog. If the object page is deleted, it once again is available as an option. See [Export and Packaging Considerations for Lightning Bolt Solutions](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_considerations.htm&release=264.0.0&type=5 "Before you export and package a Lightning Bolt Solution, keep the following considerations and limitations in mind.").
4. To distribute your page, [create a managed package](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_package.htm&release=264.0.0&type=5 "After you create a Lightning Bolt Solution, package the solution to distribute it to other users or orgs. You can upload the package to AppExchange to share or sell your solution.") that includes the page. Or add the page to a Lightning Bolt Solution, and include it in the package.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note You can quickly get to the Package page of Salesforce Setup by selecting **Package the Experience Builder page** in the export page success message.

To delete an exported or imported page, from Setup, in the Quick Find box, enter Digital Experiences, and click **Pages**.

Existing pages in Experience Builder that are based on the deleted page are unaffected. However, deleted pages no longer appear in the New Page dialog.

#### See Also

- [Export and Packaging Considerations for Lightning Bolt Solutions](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_considerations.htm&release=264.0.0&type=5 "Before you export and package a Lightning Bolt Solution, keep the following considerations and limitations in mind.")
- [_First-Generation Managed Packaging Developer Guide_: Create and Upload a Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/uploading_packages.htm)