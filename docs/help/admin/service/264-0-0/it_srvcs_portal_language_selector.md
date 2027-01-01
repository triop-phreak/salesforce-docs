---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8ebce978c7058dbb7285923d1b7ba47e6b7335e52a1972816d3209a65af0431
title: Add a Language Selector to the Employee Services Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_portal_language_selector.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_language_selector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb11d55c47fb53d44784ae52c54370af8d1900cd36cdbcbbd36586c60d9cbcb9
description: Your employees can view the Employee Services portal in the language they prefer. Add the Language Selector component so they can switch the portal's display language themselves. The interface language changes, but the data in your records stays in its original language.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Add a Language Selector to the Employee Services Portal

Your employees can view the Employee Services portal in the language they prefer. Add the Language Selector component so they can switch the portal's display language themselves. The interface language changes, but the data in your records stays in its original language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96733e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96733e74 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96733e74 ">Create and Setup Experiences</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The Language Selector component is available only on Employee Services portal sites that use the Agentforce Employee Center template.

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites** under Digital Experiences.
2. Next to your Employee Services portal site, click **Builder** to open the site in Experience Builder.
3. In the Settings panel, select **Languages**, and then add and activate each language you want to offer.
    
    The Agentforce Employee Center template is an enhanced Lightning Web Runtime (LWR) site, so you can add only languages that are already enabled in your Salesforce org, up to 40. For each language, select **Activate and show in the language selector**. For the steps, see [Add a Language to Your LWR Site](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/multilingual_lwr_add_language.htm).
4. Open the page where you want employees to switch languages, such as the site header or the **Home** page.
5. Click the **Components** icon to open the Components panel.
    
    For an overview of how the Pages menu, Components panel, and property editor work in Experience Builder, see [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US) in Salesforce Help.
6. Drag the **Language Selector** component from the Components panel onto the page.
7. Click **Publish** to make the Language Selector available to employees.

Employees can now choose their language from the Language Selector on the portal. Their selection changes only what the portal displays, such as labels, buttons, and navigation. This selection doesn't change the language of the data stored in your records.