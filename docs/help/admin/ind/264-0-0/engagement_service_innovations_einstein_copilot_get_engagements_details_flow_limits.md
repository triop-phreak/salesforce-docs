---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2e1cb82a01d050a8554ad2d3fc99f5ab9b6f4dc942ddca4d14cda90fbd3222d
title: Engagement Copilot Flows Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/engagement_service_innovations_einstein_copilot_get_engagements_details_flow_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.engagement_service_innovations_einstein_copilot_get_engagements_details_flow_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29649230869887f8696c10181d6d35343681f8e9969b7be77a3da45d9971d180
description: Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Engagement Copilot Flows Limitations

Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Industry Service Excellence add-on license</td></tr></tbody></table>

Consider these limitations when you use the Engagement Copilot flows:

- Users can generate a summary with the Service Innovations Einstein Copilot: Get Engagements Details flow if the organization-wide sharing defaults (OWDs) are set to public read only or public read/write. If OWDs are set to private, users can generate a summary of the engagement records that they can access.
- The summary generation fails if the flow generates data that exceed the token limit of the large language model (LLM) selected in the Generate Engagements Summary prompt template. To generate the summary, create a prompt template and select an LLM model that supports more tokens. You can't select a different LLM model after cloning the Generate Engagements Summary prompt template.