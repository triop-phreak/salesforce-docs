---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d2f6da8f9bda9c896ce81e100d1f84649b2929c78beb7e883ff9ff90dfc3616
title: Set Up CMS Content Search in an LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_search_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_search_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f3a3f7c2b80a6a56b5702219fd9737324994d5a93e9ec4763922bfd2b155cfe
description: In enhanced LWR sites, visitors can search for CMS content published from enhanced CMS workspaces. Visitors can also search for content within the Rich Content Editor and HTML Editor components, as well as within page title metadata. Use the Search Bar and Results Layout components to add the search functionality to your enhanced LWR site.
products:
  - Experiences
release: "264"
---
# Set Up CMS Content Search in an LWR Site

In enhanced LWR sites, visitors can search for CMS content published from enhanced CMS workspaces. Visitors can also search for content within the Rich Content Editor and HTML Editor components, as well as within page title metadata. Use the Search Bar and Results Layout components to add the search functionality to your enhanced LWR site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23013e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23013e79 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23013e79 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Visitors can search only indexed content, so after you publish fresh content in your site or in the connected CMS workspace, rebuild the index. In Experience Builder, navigate to **Settings | Search**, and then click **Rebuild Index**.

CMS Content Search isn’t available for Government Cloud organizations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Searches that contain partial keywords don’t return search results. However, if a user enters a misspelled word in the Search field, CMS Content Search attempts to correct the word and provides search results for records that contain the corrected words.

Search results can only be shown on a standard Search page, so to use the Results Layout component, you must first create the search page.

1. In Experience Builder, click the Pages menu on the top toolbar, and then click **New Page** at the bottom of the menu.
    
    ![Pages menu with New Page button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/pages-new-page-highlighted.png)
2. Select the **Standard Page** type.
3. Select the preconfigured **Search** page and click **Next**.
    
    ![New Page with Search option selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/new_page_search.png)
4. Enter a name and URL for the page, and then click **Create**.
5. From the Components panel, drag the **Search Bar** component onto the header section of the page. When you add the component to the header section, CMS content search is available across all site pages.
6. To open the properties panel of the Results Layout component, drag the component from the Components panel onto the page, and click the component on the canvas.
7. From the properties panel, make sure the **Results Source** field displays the **CMS Content** option.
    
    ![Results Source field with CMS Content selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/results_source_cms_content.png)
8. Preview and publish your site.