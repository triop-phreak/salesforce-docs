---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6cc848c61845ec91782242b1e82cae7edd712cf06d611e924f7009044e0ee89
title: Run-time Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/use_interaction_studio_to_personalize_websites_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1239c96ad3971625e40d1e83f9d1fe43a8d983739574bc6ad26e72cae8502a2b
description: Learn how data flows through the configurations when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.
products:
  - Cross Cloud
release: "264"
---
# Run-time Workflow

Learn how data flows through the configurations when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.

![Workflow Image for Using Interaction Studio to Personalize Websites](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/z_solutionkits/images/use_interaction_studio_to_personalize_websites_workflow.png)

This diagram illustrates the workflow for using Marketing Cloud Personalization to personalize Experience Cloud websites.

Experience Cloud pages are built using different components. This integration includes two additional components (LWCs): the Data Capture component and the Personalization component.

- The customer visits an Experience Cloud website. (1)
- The Data Capture component captures customer data for logged-in users and initializes Marketing Cloud Personalization for all users. (2)
- Marketing Cloud Personalization receives user data and requests personalization campaigns. (3)
- In parallel, each Personalization Lightning component informs Marketing Cloud Personalization that it’s available and waits for the personalized content. (4)
- Marketing Cloud Personalization registers each of the Personalized Components and continues its execution flow. (5)
- Marketing Cloud Personalization receives campaigns and generates personalized HTML content using Web Templates. (6)
- Marketing Cloud Personalization web templates send content events to Personalization Lightning Web components. These events include information about target content zone IDs and personalized content. (7)
- Personalization Lightning Web components receive these events and populate content on the Experience Cloud Website. (8)
- The customer receives personalized content on the Experience Cloud website. (9)
- The customer interacts with the personalized content. (10)
- Personalization Lightning Web components capture campaign impressions and clicks and send them back to Marketing Cloud Personalization. (11)
- Marketing Cloud Personalization receives impression and click events and makes them available for further personalization and segmentation. (12)

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next steps in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you use Marketing Cloud Personalization (formerly Interaction Studio) to personalize Experience Cloud websites.">Design Considerations</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.use_interaction_studio_to_personalize_websites_configurations.htm&amp;release=264.0.0&amp;type=5" title="Use these configurations to personalize Experience Cloud websites using Marketing Cloud Personalization (formerly Interaction Studio).">Configurations</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Introduction to Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Marketing Cloud Personalization Web Integration](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration.html)
- [Marketing Cloud Personalization Web Templates](https://developer.salesforce.com/docs/marketing/personalization/guide/personalization-template-system.html)