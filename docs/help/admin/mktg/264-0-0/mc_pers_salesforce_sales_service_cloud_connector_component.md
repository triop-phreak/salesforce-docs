---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5e677dd8ad8567d2af1acc206625570d29b68ff259579eb6867dfe069899d72
title: Add Next-Best Components to a Contacts or Leads Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_connector_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d746a2f251726b615be226de8c08a51b0b53bb612a68c761906aaffc0ca22d
description: Add components to view next-best offers or recommendations for a contact or lead.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Next-Best Components to a Contacts or Leads Page

Add components to view next-best offers or recommendations for a contact or lead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41911e54">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41911e54 ">To add components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41911e54 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Before adding the next-best components, set up your environment as described in [Personalization for Sales and Service Cloud Integration Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_prereqs.htm&release=264.0.0&type=5 "Before configuring Personalization experiences, make sure to set up your environment by completing these prerequisites in order.").

You must also have these components configured:

- Recipes built to support your business strategy for recommendations.
- A configured Einstein Decisions feature set.

1. Next to Setup, select the **Sales** or **Service** app.
2. Open a **Contact** or **Lead** record.
3. Click the Setup icon and select **Edit Page**.
4. In the **Components** pane, in the Custom section, drag **Next Best Product** and **Next Best Promotion and Action** onto the page. The contact page loads with the two new components.

#### See Also

- [Configure Server-Side Campaigns for Next-Best-Offers](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_server_side_campaign_next_best_offers.htm&release=264.0.0&type=5 "To use the next-best offers component, you must configure server-side campaigns in Marketing Cloud Personalization. A developer must create the server-side template.")
- [Configure Server-Side Campaigns for Next-Best-Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_server_side_campaign_next_best_recommendations.htm&release=264.0.0&type=5 "To use the next-best recommendations component, you must configure server-side campaigns in Marketing Cloud Personalization. A developer must create the server-side template.")