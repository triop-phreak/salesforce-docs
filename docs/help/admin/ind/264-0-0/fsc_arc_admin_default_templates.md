---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5765fa4b69efd6f124cae966e61d9eb29bcac9cf1ada90abd9de7a2c6306898e
title: Use Default Templates in ARC for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_default_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_default_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b96c0947c0a2201bae62279163d8b34d1d7aa9b24b8a40663db3028096a71e79
description: Use preconfigured ARC relationship graph templates to build relationship graphs.
products:
  - Financial Services
release: "264"
---
# Use Default Templates in ARC for Financial Services Cloud

Use preconfigured ARC relationship graph templates to build relationship graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68844e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68844e71 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68844e71 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before you start, confirm that the Financial Services Cloud package is installed and person accounts are configured.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**, then click **Default Templates**.
3. Click **B2B Graph** or **B2C Graph**.
    
    In a B2B Graph (Business to Business Relationship Graph), preconfigured nodes show subsidiaries, employees, opportunities, and cases for your commercial clients.
    
    ![Business to Business ARC graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_b2b_graph.PNG)
    
    In a B2C Graph (Business to Customer Relationship Graph), preconfigured nodes show members, related households, and household accounts for your clients.
    
    ![Business to customer ARC graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_b2c_graph.PNG)
4. (Optionally) Configure the Actions tab for each node.
5. (Optionally) Add more child nodes.
6. Save your changes.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)
- [Get Ready to Use Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_preinstall_tasks.htm&type=5&language=en_US)