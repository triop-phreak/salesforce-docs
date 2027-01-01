---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b46d8afd2862aef57681f2f0f686694cbe3bab7817d4621ee4230e4b5e4ee16
title: Assign an Audience to a Branding Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_audiences_branding_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_audiences_branding_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718eb1e64662c8993560c3afb5d3d272e4d5d258f3c349385df5ea3bf8663a8c
description: You can tailor your branding to different audiences. For example, you can show one look and feel to your customers and another to your partners.
products:
  - Experiences
release: "264"
---
# Assign an Audience to a Branding Set

You can tailor your branding to different audiences. For example, you can show one look and feel to your customers and another to your partners.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56771e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56771e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56771e79 ">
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
        </tbody>
      </table>

1. In Experience Builder, open the Theme panel, click the down arrow next to the panel title, and select **Manage Branding Sets**.
    
    ![Theme panel in Experience Builder highlighting the branding set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_audience_branding_set.png)
2. In the Branding Sets pane, click the down arrow for the branding set that you want to work with, and select **Assign**. Or, if the branding set already has an assigned audience, select **Edit Assignment**.
3. In the Assign Audience window, click **New Audience**. Name the audience, set the criteria to define it, select the conditions when the audience matches, and click **Save & Assign**.
4. To assign an existing audience to the branding set, select the audience, click **Assign**, and click **Done**.
    
    ![Assign Audience window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_audience_assign_audience.png)
    
    You can’t assign an audience that includes record-based criteria to a branding set. Therefore, the Assign Audience window for a branding set doesn’t show audiences that include record-based criteria.
5. To make these changes visible to your site visitors, publish the site.

Each Experience Cloud site has a branding set that’s assigned to the default audience. Site visitors who don’t meet the criteria for an assigned audience see the default branding. You can’t edit the audience assignment of the default branding set.

#### See Also

- [Considerations for Audience Targeting in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.networks_audience_use_considerations.htm&release=264.0.0&type=5 "Audiences are a great help when you want to target specific user segments with relevant site content. As you work with audiences, there are some things to consider.")
- [Criteria Types and Conditions for Audience Creation](https://help.salesforce.com/s/articleView?id=experience.networks_audience_crm.htm&release=264.0.0&type=5 "You can use several types of criteria to define an audience and determine the conditions under which the criteria apply.")
- [Create an Audience for an Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_visibilty_manage.htm&release=264.0.0&type=5 "You define an audience by selecting criteria and the conditions under which the criteria apply. After you create an audience, you can assign it to a page variation, branding set, or component. You also can assign an audience to a component variation to personalize the content that different user segments see in the CMS Collection, Navigation Menu, and Tile Menu components.")
- [Prioritize Audiences in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.networks_audiences_prioritize_audiences.htm&release=264.0.0&type=5 "When site visitors meet the criteria for more than one audience, you can prioritize which page variation, branding set, navigation menu, or CMS collection they see. To prioritize audiences, at least two audiences must be assigned to the page variation, branding set, or component variation.")