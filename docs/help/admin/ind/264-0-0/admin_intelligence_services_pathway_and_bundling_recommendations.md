---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e46c3944601d896965fa6622da9fc0bb54d68ed8a699b0c76a24bb74c7c3d0
title: Services Pathway and Bundling Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligence_services_pathway_and_bundling_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ed1dd61dc6d335985323c35f837922b4008286698c0d880f9f9e669a930a678
description: Get recommendations about the services that are likely to be received by payers based on a member’s primary diagnosis by creating an app using the Services Pathway and Bundling Recommendations template. You also get recommendations about the services that are likely to be requested by providers based on a member’s primary diagnosis and previously submitted authorization requests. Use these recommendations to make quicker clinical determinations and provide timely care.
products:
  - Health
release: "264"
---
# Services Pathway and Bundling Recommendations

Get recommendations about the services that are likely to be received by payers based on a member’s primary diagnosis by creating an app using the Services Pathway and Bundling Recommendations template. You also get recommendations about the services that are likely to be requested by providers based on a member’s primary diagnosis and previously submitted authorization requests. Use these recommendations to make quicker clinical determinations and provide timely care.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
              Revenue Intelligence for Health license</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Sync Data from Necessary Objects to Generate Services Pathway and Bundling Recommendations](https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_sync_local_data.htm&release=264.0.0&type=5)**  
    The Einstein Discovery model needs features from specific objects to generate the recommended list of services to include in authorization requests.
- **[Create an App to Get Recommended Services and Drugs](https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_create_app.htm&release=264.0.0&type=5)**  
    Use the Services Pathway and Bundling Recommendations template to create an app that generates a list of services that are likely to be included in authorization requests.
- **[Services Pathway and Bundling Recommendation Recipes, Datasets, and Dashboards](https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_recipes_datasets_dashboards.htm&release=264.0.0&type=5)**  
    The app created using the Services Pathway and Bundling Recommendations template creates preconfigured recipes that can be customized, datasets, and dashboards that show the recommendations.

#### See Also

- [Artificial Intelligence for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_ai_usecases.htm&release=264.0.0&type=5 "Get predictions about the likelihood of prior authorization requests breaching service-level agreements (SLA), and recommendations about services that are likely to be received and requested by payers and providers.")