---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bdbbd98a3cd685c36bb40998fbc43b5808f2fb5890d47c2814ab3e49305df44
title: Set Up Usage Management in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_usage_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_usage_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d201b52cc5e960fc2d744607033ee58c1b76bb3cb5333e14f510a5c2389f549a
description: Usage Management provides the essential components for tracking and managing the consumption of your usage-based products. To implement this framework effectively, first set up usage management objects, such as usage resources, product usage grants, and their units of measure. This setup represents the foundational layer of your configuration and is a prerequisite for creating usage management policies. The policies ensure that consumption data can be accurately aggregated, grant policies can be correctly applied, and overall usage can be managed with efficiency.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Usage Management in Revenue Cloud

Usage Management provides the essential components for tracking and managing the consumption of your usage-based products. To implement this framework effectively, first set up usage management objects, such as usage resources, product usage grants, and their units of measure. This setup represents the foundational layer of your configuration and is a prerequisite for creating usage management policies. The policies ensure that consumption data can be accurately aggregated, grant policies can be correctly applied, and overall usage can be managed with efficiency.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Customers purchase sellable products. Usage grants, usage resources, and policies are defined for these sellable products. Salesforce uses the Usage Resources object for consumption data processing and the Usage Product object for invoicing consumption overages.

## Choose Your Setup Path

You can set up your usage-based product via two paths. Review the supported product types and limitations before you begin.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:37.49999999999999%">
          <col style="width:62.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96138e46">Setup Path</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96138e49">Recommended For</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setup Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d96138e46 ">Guided workflow</td>

            <td data-label="Recommended For" class="slds-cell-wrap" style="vertical-align:top;" headers="d96138e49 ">
              <ul>
                <li>First-time setup of anchor and pack products</li>

                <li>Step-by-step validation with cross-object checks at each stage</li>

                <li>Out-of-the-box default policies that reduce manual configuration</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d96138e46 ">Manual configuration</td>

            <td data-label="Recommended For" class="slds-cell-wrap" style="vertical-align:top;" headers="d96138e49 ">
              <ul>
                <li>Commitment-based usage products—quantity, monetary, or token</li>

                <li>Advanced users who need direct control over individual policy records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip If you're setting up a usage-based product for the first time, use the guided workflow. Before you start, review the record limits, supported policy types, and custom field constraints. See [Guided Workflow Considerations and Limits](https://help.salesforce.com/s/articleView?id=ind.um_guided_workflow_considerations.htm&release=264.0.0&type=5 "Review the record limits, supported policy types, and custom field constraints when you configure your usage product.").

Complete all of the following steps before continuing to use Usage Management.

- **[Usage-Based Product Setup with Guided Workflow](https://help.salesforce.com/s/articleView?id=ind.um_usage_product_setup_with_guided_workflow.htm&release=264.0.0&type=5)**  
    A logical, sequential workflow guides you through a structured journey—creating a base product and resource definition, defining policy, linking Product Usage Grant (PUG), and setting rates. Finally, you can activate all records created through the journey with one click. It also simplifies the setup by providing preselected, out-of-the-box default policies.
- **[Configure Usage Management Records Manually](https://help.salesforce.com/s/articleView?id=ind.um_configure_usage_records.htm&release=264.0.0&type=5)**  
    Use manual configuration when your setup requires direct control over individual records or involves product types that the guided workflow doesn't support.
- **[Validate Your Usage Product Setup](https://help.salesforce.com/s/articleView?id=ind.um_validate_your_setup.htm&release=264.0.0&type=5)**  
    Run the product validator after you complete your usage management setup by using the guided workflow or manual configuration. The validator checks your configuration for errors and identifies the specific record to resolve before you activate them.