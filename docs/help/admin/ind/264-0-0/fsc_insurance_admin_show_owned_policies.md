---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb3f5c57eb433c8119d53ced4516c6368e5f1145a0bdf0c331c32d5adc4a57d0
title: Show All Policies or Only Owned Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_show_owned_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_show_owned_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f542641b87ff31c236cfd63e882e16cf05bec1c9eaa591892090157c93e986
description: On a business account or person account page, by default, the Policy component shows only the policies that the client owns. It doesn’t show the policies in which the client is a participant. Similarly, on a household page, the Policy component shows only the policies that the household members own. It doesn’t show the policies in which household members are participants.
products:
  - Financial Services
release: "264"
---
# Show All Policies or Only Owned Policies

On a business account or person account page, by default, the Policy component shows only the policies that the client owns. It doesn’t show the policies in which the client is a participant. Similarly, on a household page, the Policy component shows only the policies that the household members own. It doesn’t show the policies in which household members are participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can edit your account or household page, and configure the Policy component to include one or more participant roles such as beneficiary, driver, or subscriber. When you do that, the policy list includes both the owned policies and the policies where the client or the household members are participants.

And, at the top of the list, click the filter ![Quick action menu botton.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_admin_insurance_lex_icon_action_list_item_dropdown.png). You see the Show only owned policies option. Select this option to view only the owned policies and exclude any participant policies.

The policies are grouped by policy type. The policies that don’t have a policy type are grouped under the Others policy type. A group can show a maximum of five policies. Use the All Policies link at the bottom of the Policy component to view all the policies owned by the client or the household.

If you don’t select the Show only owned policies option, you see two links at the bottom of the list: All Owned Policies and Other Policies.

![Image showing All Owned Policies and Other Policies links](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_other_policies.png)

- For an account, the All Owned Policies link opens the Insurance Policies list view, which shows all the policies that the client owns. The Other Policies link opens the Insurance Policy Participants list view, which shows all participant records for the client.
- For a household, the All Owned Policies link opens the Household Insurance Policies list view, which shows all the policies that the household members own. The Other Policies link opens the Household Insurance Policy Participants list view, which shows all participant records for household members.

#### See Also

- [Add Policy and Events and Milestones Components to Your Account Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_add_lightning_components.htm&release=264.0.0&type=5 "Add the Policy and Events and Milestones components to your custom Account record page to give agents a consolidated view of their customers’ life events or milestones, insurance policies, claims, and other related details.")