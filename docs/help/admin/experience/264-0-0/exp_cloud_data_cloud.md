---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2907ab062f46f13abb0fc7364785a94dd74e51b19892df0fb9bbbaeaa774bf0d
title: Connect Experience Cloud to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e201f2e17df03338cba2d1fc40fc761878bf6be053bacb35b52c106826e176e8
description: To provide customers the personalized, individual experiences they now expect, you need detailed insights about your users and how you can best engage with them. By connecting your enhanced LWR sites to Data 360, you can capture and send user interaction data, such as clicks, scrolls, and product interactions, to Data 360. From there, you can organize your data and use it to create unified profiles, build robust site analytics, personalize your sites, generate recommendations, and discover new ways to use AI.
products:
  - Experiences
release: "264"
---
# Connect Experience Cloud to Data 360

To provide customers the personalized, individual experiences they now expect, you need detailed insights about your users and how you can best engage with them. By connecting your enhanced LWR sites to Data 360, you can capture and send user interaction data, such as clicks, scrolls, and product interactions, to Data 360. From there, you can organize your data and use it to create unified profiles, build robust site analytics, personalize your sites, generate recommendations, and discover new ways to use AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important

- The Data 360 integration isn’t available in Developer Edition orgs with Namespace configured.
- The standard Data 360 license is limited to one data space. To create additional data spaces, purchase the Data Spaces add-on license. See [Data 360 Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note This topic includes steps found in multiple products and requires different roles to complete.

## Set Up Data 360

If you’re new to Data 360, your org requires some setup to get everything flowing correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d121579e122">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e122 ">To access Data 360 Setup:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e122 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

- Data 360 admin: If you’re new to Data 360, start with [Get Started with Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&type=5&language=en_US). If not, skip to the next task on this page, Connect Your Enhanced LWR Site to Data 360.
- If you plan to connect your site to a non-default data space, see [Create a Data Space](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_spaces_create.htm&type=5).

## Connect Your Enhanced LWR Site to Data 360

To capture detailed information about your site interactions and send it to Data 360 for ingestion, connect your enhanced LWR site to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121579e192">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e192 ">To create an Experience Cloud site:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e192 ">Create and Set Up Experiences AND View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e192 ">To customize or publish an Experience Cloud site:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121579e192 ">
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

1. From Setup, in the Quick Find box, enter Digital Experiences and then click **All Sites**.
2. Find the enhanced LWR site that you want to connect to Data 360 and click **Builder**.
3. In Experience Builder, go to **Settings** | **Integrations**.
4. On the Data 360 card, select **Add to Site**.
5. Select **Share site data with Data 360**.
    
    After you connect an LWR site to a data space, you can’t change the connection to a different data space. This limitation also applies to Data 360 integrations created in Spring ’25 or earlier, which use the default data space. You can’t move data from one data space to another. To use a different data space, delete the site’s Data 360 integration, and then reconfigure the integration with the new data space.
    
    The integration process can take up to an hour.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note If you don’t see all your site data, a data space filter might be excluding it. Users with the Data Cloud Architect permission set can review data space filters in **Data 360** > **Data Spaces**. See [Add Filters to a Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_add_filters_to_a_data_object.htm&type=5&language=en_US). If your org uses business units, also see [Configure Business Unit Filters for DLOs](https://help.salesforce.com/s/articleView?id=mktg.configure_dlo_filters_for_bu.htm&type=5&language=en_US).
6. Check your email for confirmation that your setup is complete. When you receive your confirmation email, publish your site.

## Track User Interactions

After your integration is set up, a set of interaction events is automatically mapped to Data 360. User consent is turned off by default for Experience Cloud sites. That means that even if you turn on Data 360, user information isn’t captured until you consent on behalf of your customers or implement a consent-management platform (CMP) app.

1. Create [consent management](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/data_cloud_consent_management.htm) options.
2. Check out our [event reference](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/data_event_reference.htm) guide to find out what you’re tracking.
3. Confirm that [your connection and data streams are active](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/data_cloud_setup.htm).

#### See Also

- [_Salesforce Help:_ Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US)
- [_LWR Sites for Experience Cloud:_ Manage Data in LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/data_management.htm)