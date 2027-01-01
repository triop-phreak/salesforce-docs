---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6307302d50a569bc91e0575f4235593043b4dcd90b2e898f3ed4f64bde954426
title: Add and Deploy Verified Queries with a Tableau Next Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_deploy_verified_queries_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_verified_queries_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ede6d8c31d7abbdfd6b3483b530953e3654c993fa199bd337bcafec2a11a452
description: Add verified queries to a Tableau Next data kit, deploy the kit with the semantic model, and confirm each question's status in the target org.
products:
  - Tableau Next
release: "264"
---
# Add and Deploy Verified Queries with a Tableau Next Data Kit

Add verified queries to a Tableau Next data kit, deploy the kit with the semantic model, and confirm each question's status in the target org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32888e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32888e67 ">To verify queries and confirm their status in Q&amp;A Calibration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32888e67 ">Tableau Admin OR Data Analyst</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32888e67 ">To create and deploy the data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32888e67 ">Salesforce Admin OR Tableau Admin</td>

          </tr>
        </tbody>
      </table>

Confirm these items before you add or deploy verified questions.

- Each question shows Verified in **Q&A Calibration** in the source. Draft queries and the queries in Needs Validation stay in the source.
- The target org, such as a sandbox, has a Tableau Next license.
- The semantic model for each verified query already exists in the target org, or that model is in the same data kit.
- The verified questions are in the default dataspace.

A data kit includes each verified query with the semantic model that the question belongs to. After the data kit deploys, the Tableau Agent in the target org uses that query while the status is Verified.

1. Open the data kit. From **Data Kit Contents**, click **Add Verified Questions**.
    
    Verified questions appear as their own component category, along with data models and data streams.
2. Search for the questions and select one or more.
    
    Each row shows the question text and its semantic model.
3. Keep the related semantic model in the data kit.
    
    Tableau Next selects the semantic model for each query and adds the model to the data kit. Deployment fails when that model is absent from the target org.
4. Save the data kit.
5. Deploy the data kit to a sandbox or to production.
    
    See [Deploy Tableau Next Assets](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_sandbox.htm&release=264.0.0&type=5 "Deploy Tableau Next workspaces, visualizations, and dashboards from your sandbox org to other sandbox orgs and your production Data 360 home and companion orgs using change sets. You can also deploy Tableau Next and Data 360 assets from sandbox to production home orgs using data kits. Using sandboxes allows you to develop, test, and train without compromising the data and apps in your production org. Using change sets and data kits for deployments moves the customizations you created and tested in your sandbox directly to your production org. Use the Metadata API to deploy Tableau Next Data Apps from a sandbox org to a production org.") to complete the packaging and deployment.
6. Open **Q&A Calibration**, select the deployed semantic model, and confirm the status of each query.
    
    When the Tableau Agent version and the semantic model match the source, the query stays Verified. When the Tableau Agent version differs, Tableau Next sets the status to Needs Validation.

Deployment of a verified query fails in these cases.

- The target org doesn’t have a Tableau Next license.
- The same verified query already exists in the target org. The data kit leaves that query unchanged. Remove or rename the query in the target org, and deploy the data kit again.
- The semantic model is absent from the data kit and from the target org.

When you remove the semantic model from the data kit and that model is in the target org, the queries deploy and the status is Needs Validation. When you keep the semantic model in the data kit, Tableau Next compares the Tableau Agent version in the target org with the version in the source org. The comparison sets the status of each query.

After a successful deployment, each query has a status in **Q&A Calibration** for that semantic model. Tableau Agent uses the query for grounding while the status is Verified. Tableau Agent skips the query while the status is Needs Validation.

Tableau Next sets the status from the Tableau Agent version in the target org.

  
| Scenario | Resulting Status | What It Means |
| --- | --- | --- |
| The Tableau Agent version in the target org matches the Tableau Agent version in the source org. | Verified | Tableau Agent uses the query for grounding. |
| The Tableau Agent version in the target org differs from the Tableau Agent version in the source org. | Needs Validation | Tableau Agent skips the question until you verify the query again. |
| The target org has more than one Tableau Agent version active. | Needs Validation | Tableau Agent skips the query, the same as when the Tableau Agent version differs. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example

A sales semantic model has this verified question: "What was the pipeline by region last quarter?" The question runs the model's pipeline query. After the data kit deploys, the Tableau Agent in the target org uses that question and that same pipeline query while the status is Verified.

If the status is Needs Validation, verify the question in **Q&A Calibration**. Tableau Agent uses the queries for grounding after you verify the question.

#### See Also

- [Deploy Tableau Next Assets](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_sandbox.htm&language=en_US)
- [https://help.salesforce.com/s/articleView?id=analytics.tua\_deploy\_assets\_datakit.htm](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_datakit.htm&language=en_US)
- Deploy Tableau Next Assets in a Data Kit
- [https://help.salesforce.com/s/articleView?id=analytics.tua\_data\_sdm\_qa\_calibration.htm](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&language=en_US)
- Use Q&A Calibration to Improve Accuracy in Tableau Agent
- [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&language=en_US)