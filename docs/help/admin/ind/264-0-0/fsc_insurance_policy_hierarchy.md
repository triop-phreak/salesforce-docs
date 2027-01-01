---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8266f1348ae5edef93f0b8d7c545e88b00e46a7c98fe114dd3b7ebe20f192208
title: Show a Policy’s Parent and Child Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_policy_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_policy_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1660444bfd1b03265ac95083a994102b8d1cf37ab7142416b4841989627e21e6
description: Enable policy hierarchy to give agents easy access to a policy’s parent or child policies right from the list of policies on the client record page. It’s easier for agents to track policies with a hierarchical view available at a glance.
products:
  - Financial Services
release: "264"
---
# Show a Policy’s Parent and Child Policies

Enable policy hierarchy to give agents easy access to a policy’s parent or child policies right from the list of policies on the client record page. It’s easier for agents to track policies with a hierarchical view available at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Before you perform these steps, ensure that the Child Policies related list is added to the Insurance Policy page layout.

1. On the account record page, from Setup, select **Edit Page**.
2. Click anywhere on the Policy component to select it.
3. In the properties pane, select **Show policy hierarchy**.
4. Save your changes.

Agents can see the parent policy (1) and child policies (2) for a multiline policy in one place, without going through multiple related lists.

![Image showing parent and child policies for a multiline policy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_policy_hierarchy.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Depending on its position on the record page (main region or sidebar), the Policy component shows a maximum of five or two child policies. To view the full list of child policies, click ![View all icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_view_all_icon.png).

![Image showing the View All icon for child policies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_view_all_child_policies.png)