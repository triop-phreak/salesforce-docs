---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ace121a7f8a4befaf084b90b3af27bdbccefa8c373e3c356d60760a30d623e44
title: Make Objects Available for SEO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_seo_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_seo_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1ca93a7d9379274befa856dc053248f40e73ad82ab5e193ac42ed4aec9b9dd8
description: When you make your site public, search engines can index the pages of your Experience Builder site. However, to ensure that you don't expose sensitive data, the data displayed by objects on those pages aren’t public. Instead, you must specifically make those objects and their associated fields publicly available for indexing by search engines.
products:
  - Experiences
release: "264"
---
# Make Objects Available for SEO

When you make your site public, search engines can index the pages of your Experience Builder site. However, to ensure that you don't expose sensitive data, the data displayed by objects on those pages aren’t public. Instead, you must specifically make those objects and their associated fields publicly available for indexing by search engines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;release=264.0.0&amp;type=5">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9122e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e76 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e76 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience
                  admin, publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e76 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9122e76 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The guest user profile controls what unauthenticated users and search engines can see in a publicly available site. To make a standard or custom object’s records available for indexing, provide Read access to that object and its fields. Every instance of that object, regardless of page location, is added to the sitemap.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- To ensure that object data is available to search engines, review the sharing rules, field-level security (FLS), and permission sets assigned to an object. Even though an object and its fields are public, Salesforce security settings still determine guest user access to this data.
- Ensure that all sensitive objects are private, even objects used in private pages that aren’t included in the sitemap. All public pages and public objects are discoverable because search engines use the sitemap only as a starting point to identify which site content is available for crawling.
- Regularly review and update the objects and records that are public through your guest user profile. This best practice controls the scope of your sitemap and helps keep your site secure.
- To be included in your sitemap, knowledge articles on Aura sites must have at least one [navigational topic](https://help.salesforce.com/s/articleView?id=experience.networks_topics_navigational.htm&type=5&language=en_US) assigned to them.

1. For Topics, Feed Items, and Questions pages, enabling object read access or creating a sharing rule isn’t required. Instead, to allow access:
    1. In Experience Workspaces, select **Administration**.
    2. On the Preferences page, select **Give access to public API requests on Chatter** and **Let guest users see other members of this site**.
    3. Save your changes.
2. For standard and custom objects, configure which objects are public using the guest user profile:
    1. In Experience Builder, select the SEO setting tab.
    2. Click **Guest User Profile**.
        
        ![SEO Tab for Object Access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/seo_seo_tab.png)
    3. Click **Edit**, and in the Standard Object Permissions section, give at least read access to the object.
    4. Save your changes.
3. Ensure that the appropriate object fields have read access using the guest user profile:
    1. In the Field-Level Security section, click **View** beside the relevant object.
        
        ![Field-Level Security View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/seo_field_security.png)
    2. Save your changes.
4. [Create a sharing rule for guest users](https://help.salesforce.com/articleView?id=networks_secure_guest_user_sharing.htm&type=5&language=en_US) for each public object.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)
    
    Warning Sharing rules allow immediate and unlimited access to all records matching the sharing rule’s criteria. To secure your Salesforce data and give your site guest users access to what they need, consider all the use cases and implications of creating a sharing rule.
5. To make your changes live, publish your site.
    
    It can take up to 24 hours for the list of available objects to appear along with the number of indexed records.
    
    ![SEO object access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/seo_table.png)

#### See Also

- [Secure Guest Users’ Sharing Settings and Record Access](https://help.salesforce.com/s/articleView?id=platform.networks_secure_guest_user_sharing.htm&type=5&language=en_US)
- [SEO Best Practices and Considerations for Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_SEO_best_practices_guest_users.htm&type=5&language=en_US)
- [Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&type=5&language=en_US)