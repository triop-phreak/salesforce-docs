---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77a8f6d8bdef6e05fb0317a01cf161cc893d7a9d8c213431da13c0b048d00368
title: Recommended Services Pathway for Payers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/health_intelligence_services_pathway_recommendations_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.health_intelligence_services_pathway_recommendations_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bff000970b4bc15b88f1611f050dc8421b21c3438d37ea5ffbafef8ba22ee8
description: The Recommended Services Pathway dashboard shows previously submitted services authorization requests for a member and services that payers are likely to receive.
products:
  - Health
release: "264"
---
# Recommended Services Pathway for Payers

The Recommended Services Pathway dashboard shows previously submitted services authorization requests for a member and services that payers are likely to receive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with
              the Revenue Intelligence for Health license</p>
          </td>

        </tr>
      </tbody>
    </table>

Payers can access this dashboard on the Case record pages. Add and apply a filter for the case or care request record IDs to see recommendations specific to a record.

- The Services Pathway tab: See the services that are likely to be received by payers in the recommendation duration selected when creating the app, and the probability of receiving the services as part of an authorization request. Understand whether the recommended services are part of the current authorization request, have been received as part of an existing authorization request, or are expected to be received in an upcoming authorization request. Segregate recommended services by service codes or drug codes. See the recommended services that are more than or equal to a likelihood percentage by selecting the percentage using the slider and sort the services based on the likelihood percentages.
    
    Payers can create a set of conditions based on these recommendations for the recommendation duration and autoapprove services that meet these conditions after the authorization requests are received. This business flow can automate clinical approvals and support quicker clinical review determinations.
    
    ![The Services Pathway tab on the Recommended Services Pathway dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/recommended_services_pathway_dashboard_services_pathway.png)
- The Member History tab: See previously submitted services authorization requests for a member and the services authorization requests’ status. Segregate the submitted services by service codes or drug codes. See the services that are created in a specific duration by selecting the duration using the slider, and sort them based on created dates.
    
    ![The Member History tab on the Recommended Services Pathway dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/recommended_services_pathway_dashboard_member_history.png)