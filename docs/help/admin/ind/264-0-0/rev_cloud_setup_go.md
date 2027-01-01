---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12a901cdee604af9c1bc14f20ec2118d9ea5034775255c1c1817e15f0b5d38d8
title: Set Up Revenue Cloud with Salesforce Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_setup_go.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_go.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce93b788b6f1cc5062f4e75577109c41a0ef78cd0105b99fcc4d255f621ac8b9
description: Salesforce Go simplifies setup by providing an intuitive, streamlined platform to configure and deploy your revenue operations quickly and efficiently. You can leverage Salesforce Go features and feature sets to rapidly configure and deploy your revenue offerings with precision and scale.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Revenue Cloud with Salesforce Go

Salesforce Go simplifies setup by providing an intuitive, streamlined platform to configure and deploy your revenue operations quickly and efficiently. You can leverage Salesforce Go features and feature sets to rapidly configure and deploy your revenue offerings with precision and scale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important If Salesforce Go videos don't display in Microsoft Edge (Chromium) browser, update your browser's local network access setting to **Allowed**.

Before you explore Salesforce Go for Revenue Cloud, make sure your user profile or permission sets include the permissions in the following table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109841e92">Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109841e95">What it allows</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e92 ">Customize Application</td>

          <td data-label="What it allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e95 ">Customize the org App Setup menu options.</td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e92 ">Assign Permission Sets</td>

          <td data-label="What it allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e95 "> Assign permission sets to users.</td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e92 ">Modify Metadata Through Metadata API Functions </td>

          <td data-label="What it allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e95 ">
            <p>Create, read, edit, and delete org metadata. </p>
            <p style="margin-bottom:0;">Users must have appropriate
              access rights to the metadata they're trying to modify. Some metadata executes in
              system context, when object permissions, field-level security, and sharing rules
              that apply to the user are ignored.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e92 ">Apex REST Services</td>

          <td data-label="What it allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e95 ">Allows access to Apex REST services.</td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e92 ">API Enabled</td>

          <td data-label="What it allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d109841e95 ">Access any Salesforce API.</td>

        </tr>
      </tbody>
    </table> ![Home page for Revenue Cloud](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_go/revgo_home.png)

- **[Revenue Cloud Features and Feature Sets](https://help.salesforce.com/s/articleView?id=ind.revgo_revenue_cloud_features_and_feature_sets.htm&release=264.0.0&type=5)**  
    Salesforce Go offers a powerful array of features and preconfigured feature sets designed to accelerate the deployment of Revenue Cloud.
- **[Configure Dunning Orchestration Solution](https://help.salesforce.com/s/articleView?id=ind.revgo_configure_dunning_orchestration_solution.htm&release=264.0.0&type=5)**  
    Quickly configure your collections process and reduce overdue invoices with automated dunning experience.
- **[Use the Revenue Cloud Subscription Selling Solution](https://help.salesforce.com/s/articleView?id=ind.revgo_use_the_rev_mgmt_subscription_selling_solution.htm&release=264.0.0&type=5)**  
    Install a reference configuration and sample data from Salesforce Go in a sandbox. Use the working subscription-selling setup to evaluate your implementation before production.