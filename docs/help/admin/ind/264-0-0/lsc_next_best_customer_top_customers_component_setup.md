---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e391e02d35b36eb29db749d3e938a02c9de0fa790199a8e8420fc3db4d99e704
title: Set Up Next Best Customers Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_customer_top_customers_component_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_top_customers_component_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f4e21ac13078b6f770ebf28c7db6171543fb70e8c97f89f124f44aa17c42955
description: Configure the Life Sciences Next Best Customers component to show prioritized accounts with clear scoring, intuitive rationale explanations, and rich account insights on the Life Sciences Cloud for Customer Engagement home page.
products:
  - Life Sciences
release: "264"
---
# Set Up Next Best Customers Component

Configure the Life Sciences Next Best Customers component to show prioritized accounts with clear scoring, intuitive rationale explanations, and rich account insights on the Life Sciences Cloud for Customer Engagement home page.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you’ve already added the NbcTopResults component to your home page, remove it before adding the Life Sciences Next Best Customers component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45229e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45229e71 ">To configure the Next Best Customer component, actions, and scores:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45229e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Watch these videos to learn the Next Best Customer setup process.

- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Design the Next Best Customer Card](https://salesforce.vidyard.com/watch/Fa87XsAF7MaboACJHAjebs)
- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Place the Next Best Customer Component on the Home Page](https://salesforce.vidyard.com/watch/vgSywvWj9mPHPaqfAD9Zi8)
- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Refine the Next Best Customer Experience](https://salesforce.vidyard.com/watch/W6c8w9cJVEXsi45fzqaREe)
- [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Power Next Best Customer with Data](https://salesforce.vidyard.com/watch/uqMqDPcGptkgbdGTHVZbLr)

1. [Create a card-view type relationship graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US) using the NBC Card template. You can use the prebuilt graph as is or [customize it according to your business needs](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_configure_card_view.htm&release=264.0.0&type=5 "Customize the record details you want to show on the next best customer card by defining the relationships between account-related objects using an actionable relationship center (ARC) graph.").
2. Add the Life Sciences Next Best Customers component to the home page by using Lightning App Builder. See [Customize the Home Page](https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_set_up.htm&release=264.0.0&type=5 "Add your company logo to your Salesforce org. Customize the components on the home page in Life Sciences by using Lightning App Builder.").
3. Update the component properties.
    1. For Graph Name, select the name of the card-view type relationship graph.
    2. For Total Cards, enter the number of cards you want to show on the home page. Enter a value from 5 through 10.

- **[Customize Next Best Customer Card](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_configure_card_view.htm&release=264.0.0&type=5)**  
    Customize the record details you want to show on the next best customer card by defining the relationships between account-related objects using an actionable relationship center (ARC) graph.
- **[Configure Quick Account Summary](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_configure_quick_account_summary.htm&release=264.0.0&type=5)**  
    Add quick account summary to the Next Best Customer card so users can evaluate account recommendations at a glance, eliminating the need to navigate to rationale pages.