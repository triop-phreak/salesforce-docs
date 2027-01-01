---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80088e14863d3bd7bbcdb2d2adc1d32cbdd469aeb6ca5d2bf943d14e31b58ec2
title: Manage Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_617267.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_617267.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 797a9f29baca29a4145bc4571f4a6a9b383fe92dc7b020d9040c1cf95d5ebdc1
description: Set up claim products and create dynamic first notice of loss intake flows for your users. Give claims adjusters a cohesive view of claims and financial data so they can efficiently assess and adjudicate claims. Establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.
products:
  - Insurance
release: "264"
---
# Manage Claims

Set up claim products and create dynamic first notice of loss intake flows for your users. Give claims adjusters a cohesive view of claims and financial data so they can efficiently assess and adjudicate claims. Establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.

Watch this video to see how to complete the initial setup for Claims Management, including claim products, first notice of loss intake flows, and claims financials.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Claims Management Initial Setup](https://salesforce.vidyard.com/watch/KhQydnK7zjD4aqc9bau1k3).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:6.5420560747663545%">
        <col style="width:93.45794392523365%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/insurance_video_minimap.png" alt="Video resources. Icon."></span>
          </td>

          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <p>Watch this video to see this feature in action.</p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&amp;language=en_US" target="_blank">Claims Management</a></li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/insurance_help_minimap.png" alt="Help resources. Icon."></span>
          </td>

          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <p>Dive deeper into Salesforce Help.</p>
            <p><em>Get Oriented</em></p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&amp;language=en_US" target="_blank">Claims Configuration Checklist</a></li>
            </ul>
            <p><em>Build End-to-End Processes with Claim Services</em></p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice_methods.htm&amp;language=en_US" target="_blank">Create and Update Claims</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice_methods.htm&amp;language=en_US" target="_blank">Create and Update Coverages</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_methods.htm&amp;language=en_US" target="_blank">Manage Claim Line Items</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice_methods.htm&amp;language=en_US" target="_blank">Recover Funds for a Claim</a></li>
            </ul>
            <p><em>Track Policy Terms with Policy Services</em></p>
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyterms.htm&amp;language=en_US" target="_blank">Create Policy Terms for Power Attributes</a></li>
              <li><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice_methods.htm&amp;language=en_US" target="_blank">Get the Current Standing of Policy Terms</a></li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/insurance_trailhead_minimap.png" alt="Traihead resources. Icon."></span>
          </td>

          <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
            <p>Use Trailhead to build and test your skills.</p>
            <ul>
              <li><a href="https://trailhead.salesforce.com/content/learn/modules/insurance-claims-foundations" target="_blank">Insurance Claims Foundations</a></li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Learn About Claims Management for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)**  
    Set up claim products and create dynamic first notice of loss intake flows for your users. Give claims adjusters a cohesive view of claims and financial data so they can efficiently assess and adjudicate claims. Establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.
- **[Set Up Claim Models](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_claim_models_617508.htm&release=264.0.0&type=5)**  
    A claim product model is the foundation of your entire claims process. When a claim is filed, the claim is created using the claim product spec as its definition and using the policy to identify available coverages and insured items. A well-planned claim model provides a variety of flexible options for customers, and intuitive and efficient tools for claims adjusters.
- **[Set Up the Claims Adjuster Workbench](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_the_claims_adjuster_workbench_619072.htm&release=264.0.0&type=5)**  
    Give claims adjusters the information and tools they need to efficiently assess and adjudicate claims.
- **[Build Business Processes for Payment Authorizations](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_build_bus_processes.htm&release=264.0.0&type=5)**  
    Set limits on how much users can authorize for claim payments, and build a workflow that routes payment authorization requests to supervisors. Users authorized to approve larger amounts receive notifications of pending requests, link directly to claim details, and approve or reject financial transactions.
- **[Work With the Claims Adjuster Workbench](https://help.salesforce.com/s/articleView?id=ind.insurance_work_with_the_claims_adjuster_workbench_620413.htm&release=264.0.0&type=5)**  
    With a cohesive view of coverages, claim participants, claim history, and financial data, claims adjusters can assess and adjudicate claims.
- **[Work With Claims Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_work_with_claims_financials_620679.htm&release=264.0.0&type=5)**  
    Claims adjusters can get a quick overview of claims and related tasks, and then dive into the management of individual claims.