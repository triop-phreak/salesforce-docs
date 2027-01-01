---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2df65773a613108c54c97cffe667b3691730e4673e6ee335394f1f7abbaa975
title: Set Up the Knowledge One Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_widget_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_widget_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86de501dc7e50b82ad7f5d54189ebe1c2acd39778adbf2c69f71d50f0d9b6b6b
description: Knowledge One is available as a widget that you can plug in to the Salesforce Console for Service or Salesforce Console for Sales. If you are using the Knowledge tab, you get the same easy-to-use interface for articles and external sources on cases and within the Salesforce Console for Service. You can search, send, and create articles, all without leaving the case.
products:
  - Service Cloud
release: "264"
---
# Set Up the Knowledge One Widget

Knowledge One is available as a widget that you can plug in to the Salesforce Console for Service or Salesforce Console for Sales. If you are using the Knowledge tab, you get the same easy-to-use interface for articles and external sources on cases and within the Salesforce Console for Service. You can search, send, and create articles, all without leaving the case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18449e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18449e58 ">To administer Salesforce Knowledge and Salesforce Console for Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18449e58 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

To maintain access to Knowledge, you or your admin must run the [Lightning Knowledge Migration Tool](https://help.salesforce.com/s/articleView?id=service.knowledge_migration_tool.htm&type=5&language=en_US) before June 1, 2025. All orgs are required to migrate from Classic Knowledge to Lightning Knowledge.

Of all the Salesforce Knowledge article widgets, the Knowledge One widget lets you:

- Attach a published Salesforce Knowledge article to the case in 1 click. In Salesforce Classic, you can attach a document from an external data source to a case if Chatter is enabled.
- Share an article as a URL, if it is shared on a public channel.
- Email an article as a PDF, if it is shared on a public channel.
- Create and manage articles.
- Make adjustments based on your window width. In the console, in windows smaller than 600 pixels, the searchable objects are displayed in a drop-down menu.

The article widget in a case feed search doesn’t necessarily use the support rep’s language. If the support rep’s language isn’t a Salesforce Knowledge supported language but their locale language is, the locale language is the search language. If neither the support rep’s language nor local language are supported, the search language is the default Salesforce Knowledge language, which you can find and set on the Knowledge Settings page.

1. From the object management settings for cases, go to Page Layouts and open your case page layout for edit.
2. To ensure the Email quick action is in the case page layout, select **Quick Actions** in the left-hand menu. Next, drag **Email** to the Quick Actions in the Salesforce Classic Publisher line. Without the Email quick action, you can’t send articles via email.
3. Disable previous article sidebar components.
    
    - To disable the Knowledge sidebar, click **Layout Properties** and ensure Knowledge Sidebar is unchecked.
    - To disable the case feed article tool, click **Feed View** and ensure Use Case Feed Article Tool in the Console is unchecked.
4. In the page layout editor, click **Custom Console Components**.
5. In the sidebar where you want the Knowledge One widget, select Knowledge One in the Type drop down and set the sidebar parameters.
    
    Email quick action to be added to the Case page layout in order to show up

If you can’t see the Knowledge One sidebar, increase its width to 250 (height to 150) in the page layout. These are the minimum measurements for the Knowledge One sidebar to display properly.

- **[Enable Knowledge One with Permission Sets](https://help.salesforce.com/s/articleView?id=service.knowledge_tab_enable_premission.htm&release=264.0.0&type=5)**  
    To switch users from the Articles tab to the Knowledge tab, add the Knowledge One permission to their permission sets.
- **[Enable Knowledge One with Profiles](https://help.salesforce.com/s/articleView?id=service.knowledge_tab_enable_profile.htm&release=264.0.0&type=5)**  
    To switch users from the Articles tab to the Knowledge tab, add the Knowledge One permission to their profiles.
- **[Compare Article Widgets for Cases at a Glance](https://help.salesforce.com/s/articleView?id=service.knowledge_widget_comparision.htm&release=264.0.0&type=5)**  
    Decide which Salesforce Knowledge article widget is best for your organization.

#### See Also

- [Compare Article Widgets for Cases at a Glance](https://help.salesforce.com/s/articleView?id=service.knowledge_widget_comparision.htm&release=264.0.0&type=5 "Decide which Salesforce Knowledge article widget is best for your organization.")