---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c17665f0101ebadf3902d1316b40cbe0c05679163ea899da2dff1b184e225e6
title: Configure Test Environments in Marketing Cloud Engagement+
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_configure_test_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_configure_test_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc302d2c865bcd13fc274f50393d270d1a075b64a4f90dfea9766252e4040034
description: Marketing Cloud Next and Marketing Cloud Engagement use different approaches to non-production environments, also known as sandbox or test environments. If your organization uses Marketing Cloud Engagement+, these different approaches impact the way that you test your marketing programs.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Test Environments in Marketing Cloud Engagement+

Marketing Cloud Next and Marketing Cloud Engagement use different approaches to non-production environments, also known as sandbox or test environments. If your organization uses Marketing Cloud Engagement+, these different approaches impact the way that you test your marketing programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

Marketing Cloud Engagement+ unites Marketing Cloud Engagement with Marketing Cloud Next and the broader Salesforce Platform in several important ways. For example, you can access Marketing Cloud Engagement data and features from within next-generation features such as Flow Builder, Data 360 segments, advanced reporting, and Agentforce. When you create campaigns that work across both platforms, it’s especially important to test your marketing programs before you move them to your production systems.

This table compares the differences in non-production environments between Marketing Cloud Next and Marketing Cloud Engagement.

  
| Feature | Marketing Cloud Next | Marketing Cloud Engagement |
| --- | --- | --- |
| Test environment type | Sandboxes | Separate business units |
| Promotion from test to production | Built-in tools for promoting to production orgs | Using Package Manager |
| DevOps tool support | Supports third-party tools such as Jenkins and Github | Limited support for third-party tools |

## Suggested Architecture

This diagram shows a sample architecture that uses both Marketing Cloud Next and Marketing Cloud Engagement. The red lines represent the synchronization of data between your Marketing Cloud Next org and your Marketing Cloud Engagement business units. The black dotted lines represent the promotion of content and orchestrations from a testing business unit or sandbox org to a production business unit or org.

![An architecture diagram that shows a test environment in Marketing Cloud Engagement connected to a Marketing Cloud Next sandbox, and similar connections among production environments. Arrows indicate the connections, and other arrows represent the promotion of content from test to production environments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mke_configure_test_environments_architecture.png)

## Build, Test, and Deploy Workflows

After you implement your testing architecture, perform end-to-end tests of your data, content, flows, and journeys. These steps describe how to test a journey and flow in testing environments, and then promote them to production environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33903e233">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33903e233 ">To configure <span>Marketing Cloud Engagement</span>:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33903e233 ">Administrator account</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33903e233 ">To configure <span>Marketing Cloud Next</span>:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33903e233 ">
                  <ul>
                    <li>Marketing Cloud Admin permission set</li>

                    <li><span>Data Cloud Architect</span> permission set</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

To perform testing in Marketing Cloud Engagement+, start by [creating a testing business unit in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_a_business_unit.htm&language=en_US). Next, [create a sandbox org in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&language=en_US).

[Connect your production Marketing Cloud Engagement business unit to your production Marketing Cloud Next org](https://help.salesforce.com/s/articleView?id=mktg.mke_configure.htm&release=264.0.0&type=5 "Before your marketing team can access the next-generation features of Marketing Cloud Next, complete these setup steps. For many customers, the setup process takes about 1–2 hours to complete."). Repeat these steps to connect your test business unit to your sandbox org.

1. Create a sample journey in your Marketing Cloud Engagement testing business unit.
    1. [Create and activate a multistep journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_multistep_journey.htm&language=en_US). Make sure that the Entry Source type for the journey is API Entry.
    2. Use the REST API to [inject a contact into the journey](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/postEvent.html).
2. Configure a flow to interact with the journey.
    1. (Optional) In your Marketing Cloud Next sandbox org, [associate the journey with a campaign](https://help.salesforce.com/s/articleView?id=mktg.mke_journey_campaign_add.htm&language=en_US).
    2. Create a flow that includes the [Send to Journey action](https://help.salesforce.com/s/articleView?id=mktg.mke_flow_send_journey.htm&language=en_US). Configure the action to send customers into your test journey.
    3. [Activate](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&language=en_US) and [test](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&language=en_US) the flow. Verify that users are sent from the flow into the journey.
3. Promote the changes to production in Marketing Cloud Engagement:
    1. In your testing business unit, [use Package Manager to package the journey](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_package_solution.htm&language=en_US).
    2. In your production business unit, [use Package Manager to deploy the packaged journey](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm&language=en_US).
    3. Configure the entry step for the promoted journey in the production business unit to use an API Event.
    4. Activate the promoted journey in the production business unit.
4. Promote the changes to production in Marketing Cloud Next.
    1. In your sandbox org, remove the Send to Journey action from the flow.
    2. [Create a change set](https://help.salesforce.com/s/articleView?id=platform.changesets_about_outbound.htm&language=en_US) that contains the flow and upload it to your production org.
    3. In your production org, [validate and deploy the change set](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&language=en_US).
    4. (Optional) Associate the promoted flow with a campaign in your production org.
    5. In the promoted flow, add the Send to Journey action and configure it to refer to the promoted journey in your production Marketing Cloud Engagement business unit.
    6. Save and activate the flow.

## Other Considerations

There are some limitations to this testing and promotion architecture.

- **Journey Customer Keys and Event Definition Keys**—In Marketing Cloud Engagement, when you promote a journey from a test business unit to a production business unit, Customer Keys and Event Definition Keys aren’t retained. Manually update the Event Definition Key for the journey in the production business unit. If the content in your journey uses the AMPscript [ContentBlockByKey()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-key.html) function, manually update the Contact Keys in the production journey.
- **Sender Profile, Delivery Profile, and Send Classification Objects**—In Marketing Cloud Engagement, when you promote a journey from a test business unit to a production business unit, the Sender Profile, Delivery Profile, and Send Classification objects aren’t retained. When you deploy the journey using Package Manager, select an existing object in Package Customization. This configuration applies to all email activities included in the deployment. If your use case requires you to use multiple objects across email activities, update each activity manually after you deploy the journey.