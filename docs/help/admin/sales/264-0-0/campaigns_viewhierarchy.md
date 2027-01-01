---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41ab9f73c16035e364f9181bf5f8832d468007d768a925e6bab590b2c6917d2e
title: Create a Campaign Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_viewhierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_viewhierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 322610070e84f4e75669f208f2d5cc4dfa403104599120c57d54697a350d0664
description: To organize campaigns and link them together, you can associate them with parent and child relationships in a campaign hierarchy. When you run reports, metrics from the child campaigns roll up to the parent.
products:
  - Sales Cloud
release: "264"
---
# Create a Campaign Hierarchy

To organize campaigns and link them together, you can associate them with parent and child relationships in a campaign hierarchy. When you run reports, metrics from the child campaigns roll up to the parent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48634e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">To view campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">Read on campaigns</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">To view campaign hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on the Parent Campaign field on
                campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">To add, edit, or delete hierarchy columns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48634e75 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

You can create a robust hierarchy up to five levels deep.

1. Create or open the campaign record of a campaign that you want to use as a child.
2. In the Parent Campaign field, select the campaign to use as the parent.
    
    ![Campaign fields show Parent Campaign field dropdown with cursor over Email Marketing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/campaigns_parent_field_selector.png)
3. To see where in the hierarchy a campaign appears, open the campaign record and click **View Campaign Hierarchy**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example

Christo wants to track his team’s email marketing efforts, so he creates the top-level campaign called Email Marketing. To organize his product communications, he creates several campaigns to use as parents: Product Newsletter, All New Widgets, and Protect Your Purchase. He also creates quarterly campaigns for new products and separate campaigns to promote service contracts. Each time he creates a new quarterly campaign, he adds the correct parent campaign.

For his campaign hierarchy, he makes Product Newsletter the parent campaign for All New Widgets and Protect Your Purchase. When he’s done, his hierarchy looks like this.

![Campaign Hierarchy screen shows 4 levels, including Product Newsletter, All New Widgets, and Protect Your Purchase. Additional parents and children round out the hierarchy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/campaigns_hierarchy_example.png)

#### See Also

- [Understand Campaign Hierarchy](https://help.salesforce.com/s/articleView?id=sales.campaigns_hierarchy.htm&release=264.0.0&type=5 "To organize and link individual marketing campaigns together, use parent and child relationships to associate campaigns in a campaign hierarchy. You can think of a hierarchy as a family tree. Metrics from child campaigns roll up to the parent, so you can access data for individual campaigns or in aggregate. You can build a hierarchy to focus on marketing channels, fiscal periods, long-term projects, or any other factor that makes sense for your business. A campaign hierarchy can support up to five levels.")