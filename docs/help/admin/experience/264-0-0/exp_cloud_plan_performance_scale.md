---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c2868c98ca7da5a629ed8e2bc3ba2fef40d413c1306b8e0243380a9755ff6af
title: Performance and Scale of Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_plan_performance_scale.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_plan_performance_scale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f82616d7ed565c81d13539f3cdbac321e017d3e531348668780a8bf623b7ce6
description: With Experience Cloud, you can build a wide range of business-to-consumer (B2C) and business-to-business (B2B) applications. Examples include help forums, self-service portals, partner and channel websites, commerce and ticketing stores, and vaccination and appointment sites. Many of these sites require high user volume and they experience high traffic. We extensively test every standard template, component, and product for performance and scale, but standard capabilities can be extended to build highly customized experiences. Customizations, high user volume, and high traffic, and more can impact a site’s performance. Salesforce offers a range of features focused on supporting performance and scale regardless of your site’s requirements.
products:
  - Experiences
release: "264"
---
# Performance and Scale of Your Experience Cloud Site

With Experience Cloud, you can build a wide range of business-to-consumer (B2C) and business-to-business (B2B) applications. Examples include help forums, self-service portals, partner and channel websites, commerce and ticketing stores, and vaccination and appointment sites. Many of these sites require high user volume and they experience high traffic. We extensively test every standard template, component, and product for performance and scale, but standard capabilities can be extended to build highly customized experiences. Customizations, high user volume, and high traffic, and more can impact a site’s performance. Salesforce offers a range of features focused on supporting performance and scale regardless of your site’s requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

For some sites, we suggest enabling performance and scale optimizations to ensure that your site meets your performance needs. Work with your Salesforce representative to identify whether your site requires further configurations.

## Why You Should Evaluate Your Site

Site patterns determine which performance optimization tools are most beneficial. Do site visitors view or create content? Does your site support a high volume of users or a high amount of traffic? Does your site use many roles? Salesforce has created performance tools to address the impact of these different site patterns and more.

For examples of Experience Cloud site types and the traffic and transaction patterns most likely to affect performance, see [Which Performance Tools Do I Need Based on My Experience Cloud Site?](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_site_use_cases.htm&release=264.0.0&type=5 "With Experience Cloud, you can build a wide range of business-to-consumer (B2C) and business-to-business (B2B) applications that have different performance and scale considerations and optimizations. This section outlines common scenarios, likely performance issues, and the best tools to optimize performance.")

## What Should You Keep in Mind?

Consider using performance tools if your site has [these attributes](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_considerations.htm&release=264.0.0&type=5 "Large-scale sites are more than just sites that support a large volume of users. Transaction loads, and heavy traffic patterns also impact the scale of a site. Large-scale sites can benefit from performance and scale optimization tools. Your account representative can advise you on which performance and scale optimizations to enable.").

- You expect a large number of site users
- You expect a high amount of traffic or transactions
- Your site requires many roles
- You’re customizing the standard Salesforce experience
- You’re using additional services at scale

## How Can You Improve Performance and Scale?

This table outlines the issues most likely to affect site performance and scale and shows the tools to use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e160">Optimization Tools</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e163">Content Delivery Network (CDN) for Digital Experiences</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e166">Experience Cloud License Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e169">Account Role Optimization (ARO) </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e172">High-Volume Creation Using Micro-Batching</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e176">Lightning Web Runtime (LWR)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e179">Apex Caching</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e182">Progressive rendering</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e185">Page Optimizer</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65454e188">Scale Testing </th>
          </tr>
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="10" style="text-align:center;vertical-align:top;" id="d65454e194">
              <strong>Performance
                Impact</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 ">High volume of users </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e163 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e166 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e169 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e172 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e176 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e179 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e182 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e185 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e188 d65454e194 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 ">High traffic </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e163 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e166 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e169 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e172 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e176 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e179 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e182 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e185 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e188 d65454e194 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 ">Heavy transaction load </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e163 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e166 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e169 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e172 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e176 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e179 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e182 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e185 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e188 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 ">Many roles</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e163 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e166 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e169 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e172 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e176 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e179 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e182 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e185 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e188 d65454e194 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 "> Heavy Customizations </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e163 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e166 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e169 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e172 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e176 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e179 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e182 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e185 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e188 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Performance Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e160 d65454e194 ">Additional Services used at scale </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e163 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e166 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e169 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e172 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e176 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e179 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e182 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65454e185 d65454e194 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d65454e188 d65454e194 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png" alt="true"></div>
            </td>

          </tr>
        </tbody>
      </table>

## Find Out More

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Account Role Optimization](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles.htm&type=5&language=en_US)

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [High-Volume Creation Using Micro-Batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_microbatching.htm&release=264.0.0&type=5 "High-volume sites often involve heavier than usual registration traffic and record creation. You can process more self-registrations and record creations per second when you process them in small batches, called micro-batches, instead of one at a time. After they’re submitted, the requests are collected into batches, and the batches are processed asynchronously. Processing transactions using micro-batching improves performance and keeps your site moving during heavy traffic spikes.")

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [LWR Sites for Experience Cloud](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm)

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Progressive Rendering](https://help.salesforce.com/s/articleView?id=experience.community_builder_prioritization_overview.htm&release=264.0.0&type=5 "Progressive Rendering prioritizes the display order of your page components. With proper planning and testing, it can improve display time performance and polish your site’s experience to better engage customers.")

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Page Optimizer](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_optimizer.htm&release=264.0.0&type=5 "The Salesforce Page Optimizer analyzes your site and identifies issues that impact performance. Use the information to refine your design and improve site performance for your members. The Page Optimizer is a free plug-in available from the Chrome Web Store. Download and install the plug-in as you would any Chrome extension.")

![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Apex Caching on Salesforce CDN for Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_apex_caching.htm&type=5&language=en_US)