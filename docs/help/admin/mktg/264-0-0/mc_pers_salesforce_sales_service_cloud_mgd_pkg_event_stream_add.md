---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a8433fb46b8e0b55c9c38f5e306c0695de0b11a4bdd3f814e626c0fcfd0f0d
title: Add the Customer Event Stream Component to a Contacts or Leads Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_mgd_pkg_event_stream_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_event_stream_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4696030212eab2beb53ba79490af6beb344d397235e7ca3ccd1c617e57a8e96e
description: Watch your customers interact with your business in real-time as well as view historical activities right on a Contacts or Leads page with the event stream component of the Personalization managed package. Events are based on the data provided by the Interactions SDK or Sitemap. For custom events, you can view event name, URL (if applicable), timestamp, and channel.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add the Customer Event Stream Component to a Contacts or Leads Page

Watch your customers interact with your business in real-time as well as view historical activities right on a Contacts or Leads page with the event stream component of the Personalization managed package. Events are based on the data provided by the Interactions SDK or Sitemap. For custom events, you can view event name, URL (if applicable), timestamp, and channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78411e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78411e54 ">To add the Event Stream component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78411e54 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Before adding the Event Stream component, set up your environment as described in [Personalization for Sales and Service Cloud Integration Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_prereqs.htm&release=264.0.0&type=5 "Before configuring Personalization experiences, make sure to set up your environment by completing these prerequisites in order.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note In the event stream, inventory status reflects the status at the time of the event. To view inventory status, make sure to specify the inventory count in the sitemap. Inventory count is stored in the product catalog. For more information about sitemaps, including catalog information examples, see the developer documentation [Getting Started with Site Mapping](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemapping-getting-started.html?q=sitemap).

1. From the App Launcher, find and select the Sales or Service app.
2. Open a contact or lead record.
3. From Setup, select **Edit Page**.
4. In the Components pane, in the Custom section, drag the Event Stream component onto the page.
5. Select a unique user identifier for identity lookup.
6. Select the Personalization identity type that matches the lead or contact’s User Identifier.
    
    For example, if you select **Email** as the user identifier, select **Email Address** as the Personalization identity type.
7. Select the dataset that you want to view.
8. Enter the number of events to show, and select the event types that you want to hide.
9. Click **Save**, and then click **Activate**.

To let non-admin users view the Event Stream component, grant access to the `InteractionStudioService` Apex class. For more information, see [Class Security](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_security.htm).