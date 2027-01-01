---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09b3ed1eec01560fb23266cb2de183b52efef20e6ca6416a94ec00849295273b
title: Add Recommended Connections to Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_setup_recommended_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_recommended_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41cefb8018fae857c8c926b9b1719f24ec5ceb52584c44195af57de789066a4e
description: Give sales reps access to the Recommended Connections component so they can see which colleagues have the strongest connections to a prospect. Reps can then get in touch with colleagues who can help get conversations going with prospects.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Recommended Connections to Lightning Pages

Give sales reps access to the Recommended Connections component so they can see which colleagues have the strongest connections to a prospect. Reps can then get in touch with colleagues who can help get conversations going with prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox, which is available in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181467e105">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181467e105 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181467e105 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Recommended Connections**.
2. Turn on the option to add the Recommended Connections component to standard contact and lead page layouts. If you use person accounts, the component is also added to standard person account page layouts.
3. To add the Recommended Connections component to custom contact, lead, and person account page layouts, use the Lightning App Builder.
4. Optionally, use the Lightning App Builder to set the number of connections to show by default in the component. You can set the number from 1 through 10. When a user clicks **View All** from the component, they can see up to 50 connections.

![Recommended Connections component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/recommended_connections_component.png)

#### See Also

- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)