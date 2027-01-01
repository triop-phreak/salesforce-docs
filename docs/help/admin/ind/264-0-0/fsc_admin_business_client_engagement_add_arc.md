---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3234c4d41aae15c88765e72662178b65baf362557dd052f6dd0b969764c04ed
title: Add ARC Relationship Graph Component to Record Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_client_engagement_add_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_client_engagement_add_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8b13f2a4a9fd6f4191004a723d9a75c4817b7f12755e5b4fd9a3d7d407a5af4
description: Add ARC relationship graph components that are created by using default templates to record details pages so that your relationship managers can visualize the ownership structure of their business clients and subsidiaries.
products:
  - Financial Services
release: "264"
---
# Add ARC Relationship Graph Component to Record Details Page

Add ARC relationship graph components that are created by using default templates to record details pages so that your relationship managers can visualize the ownership structure of their business clients and subsidiaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194774e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194774e63 ">To configure an ARC Relationship Graph: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194774e63 ">
              <p>Financial Services Cloud Extension</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Business Client Engagement</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the component for B2B Account to Account Relationship graph to the Account page layout.
    1. From the Setup menu on a record page, select **Edit Page**.
    2. In Lightning App Builder, drag **ARC Relationship Graph** onto an editable part of your page.
    3. In the ARC Relationship Graph properties pane, enter a label name.
    4. In the Properties pane, in **Graph Name**, select the graph type that you created.
    5. Activate the page as Org Default.
    6. Save your changes.
2. Similarly, add the component for B2B Applicant to Applicant Relationship graph to the Application Form page layout.

#### See Also

- [Explore an ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_explore_relationship_graphs.htm&type=5&language=en_US)