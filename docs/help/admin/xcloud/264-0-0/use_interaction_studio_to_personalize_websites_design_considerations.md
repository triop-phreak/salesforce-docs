---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e392d902b671828ebae7d7d388757cdbfedd8332b736861e77fa41e9d27fb109
title: Design Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/use_interaction_studio_to_personalize_websites_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c6875b921df5166788489e5d77f35fb3caa8567edbd7e8c4fcddabd9eaf9f1
description: Keep these design considerations in mind when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.
products:
  - Cross Cloud
release: "264"
---
# Design Considerations

Keep these design considerations in mind when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.

## Personalization Use Cases

To personalize a banner, use the native campaign and banner template functionality in Marketing Cloud Personalization.

For product and content recommendations, use the native campaign and recommendation template functionality in Marketing Cloud Personalization.

Use the exit intent (pop-up) global template in Marketing Cloud Personalization as part of the native campaign and template functionality in Marketing Cloud Personalization.

Use custom or updated global templates. Ensure that the output is HTML added to the lightning web components (LWC).

## Capture and Track Data Use Cases

Collect pageviews and interaction with Marketing Cloud Personalization in Experience Cloud. Collect and track the clicks or views of visitors and personalization interactions from Marketing Cloud Personalization-driven content.

Use anonymous data to personalize the Experience Cloud, or collect known data on the Personalization unified customer profile. Use this data for cross-channel personalization, segmentation, and so forth.

Collect unique IDs stored and passed via an Marketing Cloud Personalization call within an LWC, including available data like email and Salesforce ID. When no unique identifiers are present, user data is anonymously tracked until an identifier is known.

Data collected in Experience Cloud is added to the Unified Customer Profile and used across any personalization channel through standard Marketing Cloud Personalization methods.

Capture Unique Page IDs and Add Metadata Through Extract, Transform, Load (ETL)

Collect an ID from content, page, product, and article via tracking through an LWC. To capture the additional metadata, tie this ID to a catalog imported into Marketing Cloud Personalization via [standard ETLs](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&type=5&language=en_US).

For example, if you want to track a knowledge article, send the knowledge article ID for the page. This view matches to the ID in the content catalog and connects metadata like category, tags, and product to build affinity.

## Data Collection Limitations

Marketing Cloud Personalization Sitemaps on Experience Cloud websites don’t support collecting detailed product information and other contextual metadata from the HTML elements on the page. We recommend capturing a page’s unique ID from the URL and adding all corresponding metadata through [ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&type=5&language=en_US) for these types of tracking use cases.

For example, if you want to track a view of the knowledge article, the URL of the page usually contains the article ID. Marketing Cloud Personalization Sitemap can extract this ID, match it to the content catalog, and connect metadata like category, tags, and product referenced to build user affinities.

## Personalization Limitations

Marketing Cloud Personalization Sitemaps on Experience Cloud websites don’t support custom web templates that include interactive content relying on third-party javascript libraries. Examples include custom templates for image slideshows and content carousels. For these personalization use cases, we recommend creating additional personalization LWCs and implementing frontend UI logic there.

## Areas Requiring Further Investigation

LWCs in Aura and Lightning Web Runtime with Locker enabled can verify the Marketing Cloud Personalization integration with Experience Cloud. However, this integration on Aura components isn’t yet verified.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/back_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Review earlier steps in this solution.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_workflow.htm&amp;release=264.0.0&amp;type=5" title="Learn how data flows through the configurations when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.">Run-time Workflow</a></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next steps in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_configurations.htm&amp;release=264.0.0&amp;type=5" title="Use these configurations to personalize Experience Cloud websites using Marketing Cloud Personalization (formerly Interaction Studio).">Configurations</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Marketing Cloud Personalization ETL Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_integration.htm&type=5&language=en_US)
- [Marketing Cloud Personalization Catalogs and Profiles](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_profile.htm&type=5&language=en_US)