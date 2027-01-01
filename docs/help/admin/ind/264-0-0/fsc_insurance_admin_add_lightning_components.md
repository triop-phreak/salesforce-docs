---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14c8a6900efde98ac3a8ac6637c3dc761ba1a071068d90f4a1d8edbd6f6f5b1d
title: Add Policy and Events and Milestones Components to Your Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_add_lightning_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_add_lightning_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d1e927723eebf537055461c4648a6b7046d54568192ab31b50154aea3ba163
description: Add the Policy and Events and Milestones components to your custom Account record page to give agents a consolidated view of their customers’ life events or milestones, insurance policies, claims, and other related details.
products:
  - Financial Services
release: "264"
---
# Add Policy and Events and Milestones Components to Your Account Record Page

Add the Policy and Events and Milestones components to your custom Account record page to give agents a consolidated view of their customers’ life events or milestones, insurance policies, claims, and other related details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. In the Lightning Pages list, click **Edit** next to your Account record page.
3. Drag the **Events and Milestones** component to the account summary.
4. Create a custom tab. Give it an appropriate label. For example, name it Policies.
5. Drag the **Policy** component to the new tab.
6. Click anywhere on the Policy component to select it.
7. In the Properties pane, review the preselected policy KPIs, and change them according to your needs.
8. In the Properties pane, under Choose Participant Role, click **Select**, and then select the appropriate participant roles.
    
    By default, no participant role is selected. As a result, when an agent views a user’s record, the **Policies** tab shows only those policies that the user owns. Selecting participant roles includes policies in which the user is a participant but doesn’t own. For example, if you select the **Beneficiary** participant role, the list includes the policies in which the user is a beneficiary.
9. Save your changes.

#### See Also

- [Work with Events and Milestones](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_life_events_business_milestones.htm&type=5&language=en_US)
- [Show All Policies or Only Owned Policies](https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_show_owned_policies.htm&release=264.0.0&type=5 "On a business account or person account page, by default, the Policy component shows only the policies that the client owns. It doesn’t show the policies in which the client is a participant. Similarly, on a household page, the Policy component shows only the policies that the household members own. It doesn’t show the policies in which household members are participants.")