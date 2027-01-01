---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a87535bfc1cfa12db2224f7174a7c7da8ae1ea20e11c7d0fb17340391002917e
title: Set Up Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bea5d8cba8542c5f3da71a109e906ecd4030cb9c4841d150931808ddd45957cb
description: Use this step-by-step guidance for configuring Revenue Cloud. It outlines the setup steps for enabling revenue settings, creating profiles and users, assigning permission sets, setting up procedures, setting up all the features available in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Revenue Cloud

Use this step-by-step guidance for configuring Revenue Cloud. It outlines the setup steps for enabling revenue settings, creating profiles and users, assigning permission sets, setting up procedures, setting up all the features available in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

We recommend bookmarking this page so you can easily return to it after completing the setup steps for each feature. This will help you keep track of your progress and quickly access the instructions when you’re ready to move on to the next section.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Salesforce Go is an easier and more automated way to set up Salesforce features. It simplifies the setup process by helping you complete essential tasks such as assigning permissions, configuring prerequisites, and setting up key features all from one place. It also shows which features are available and what’s already set up, enabling you to monitor progress and manage your setup more efficiently. For more information, see [Feature Set Up and Discovery with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

![Revenue Cloud Banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/resources-product/images/landing_page/learning_map_revenue_cloud.png) <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/resources-product/images/landing_page/lm_start.png" alt="Play button in a circle"></span>
            </p>
            <p>
              <strong>Set Up</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Enable Revenue Settings</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Product Catalog Management
                  Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Salesforce Pricing Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.rm_rate_management_setup.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Rate Management Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.product_configurator_setup.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Product Configurator
                  Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.dro_basic_set_up.htm&amp;language=en_US&amp;type=5" target="_blank"><u>Dynamic Revenue Orchestrator
                  Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.um_usage_management_setup.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Usage Management Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.billing_setup.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Billing Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_get_started_with_salesforce_contracts_implementation.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Salesforce Contracts
                  Setup</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_set_up_salesforce_docgen_nine.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Salesforce Document Generation
                  Setup</u></a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_post-install_steps_for_omnistudio_docgen_winter_25_and_later.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Omnistudio Document Generation
                  Setup</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/resources-product/images/landing_page/lm_build_1.png" alt="Wrench in a circle"></span>
            </p>
            <p>
              <strong>Learn On Trailhead</strong>
            </p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/revenue-lifecycle-management-foundations" target="_blank"><u>Revenue Lifecycle Management
                  Foundations</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/product-catalog-management-quick-look" target="_blank"><u>Product Catalog Management: Quick
                  Look</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/salesforce-pricing-quick-look" target="_blank"><u>Salesforce Pricing: Quick
                  Look</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/revenue-cloud-design" target="_blank"><u><span>Revenue Cloud</span> Design</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/efficient-sales-with-revenue-cloud" target="_blank"><u>Efficient Sales with Revenue
                  Cloud</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/dynamic-revenue-orchestrator-foundations" target="_blank"><u>Dynamic Revenue Orchestrator:
                  Foundations</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/price-management-with-revenue-cloud" target="_blank"><u>Price Management with Revenue
                  Cloud</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/billing-basics-in-revenue-cloud" target="_blank"><u>Billing Basics in Revenue
                  Cloud</u></a></p>
            <p><a href="https://trailhead.salesforce.com/content/learn/modules/salesforce-contracts-foundations" target="_blank"><u>Salesforce Contracts
                  Foundations</u></a></p>
            <p style="margin-bottom:0;"><a href="https://trailhead.salesforce.com/content/learn/modules/omnistudio-document-generation-foundations" target="_blank"><u>Omnistudio Document Generation Foundations
                </u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/resources-product/images/landing_page/lm_outcome_end_2.png" alt="Wrench in a circle"></span>
            </p>
            <p>
              <strong>Know Your Resources and Get Help</strong>
            </p>
            <p><a href="https://developer.salesforce.com/docs/atlas.en-us.262.0.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm" target="_blank"><em><u>Developer Guide: </u></em><u>Revenue
                  Cloud</u></a></p>
            <p><a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/deployment_overview.htm" target="_blank"><em><u>Deployment Guide: </u></em><u>Revenue
                  Cloud</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.rev_data_migration.htm&amp;language=en_US" target="_blank"><em><u>Migration Guide: </u></em><u>Revenue
                  Cloud</u></a></p>
            <p><a href="https://trailhead.salesforce.com/trailblazer-community/topics/revenuecloud" target="_blank"><em><u>Trailblazer Community: </u></em><u>Revenue
                  Cloud</u></a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.revenue_impl_glossary.htm&amp;type=5&amp;language=en_US" target="_blank"><u><span>Revenue Cloud</span> Glossary</u></a></p>
            <p><a href="https://findpartners.salesforce.com/" target="_blank"><u>Find Your
                  Salesforce Partner</u></a></p>
            <p style="margin-bottom:0;"><a href="https://www.salesforce.com/services/success-plans/" target="_blank"><u>Salesforce Success
                  Plans</u></a></p>
          </td>

        </tr>
      </tbody>
    </table>