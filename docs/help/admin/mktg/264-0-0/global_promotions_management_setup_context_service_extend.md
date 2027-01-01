---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205d1398f36bda781708bd9d95bf67808d68267f22dc6edcd9d3c9314aca4a4d
title: Extend Standard Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_context_service_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44fbc741c6cd7cb1060ae786b20a1e2e4d6b436888efd8996445fadbdef9cb30
description: The standard CartDetailGetEligiblePromotion context definition consists of nodes and context tags that are required to configure pricing promotions with different types of promotion and promotion rule eligibility criteria. To enable marketing managers to use the standard context definition for pricing promotions, admins extend and activate the standard context definition.
products:
  - Marketing
release: "264"
---
# Extend Standard Context Definition

The standard CartDetailGetEligiblePromotion context definition consists of nodes and context tags that are required to configure pricing promotions with different types of promotion and promotion rule eligibility criteria. To enable marketing managers to use the standard context definition for pricing promotions, admins extend and activate the standard context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18120e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18120e67 ">To clone and edit context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18120e67 ">Context Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. Click **Standard Definitions**.
3. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/dropdown_icon.png) next to CartDetailGetEligiblePromotion and select **Extend**.
4. Name the context definition.
5. Click **Next** | **Next** | **Next**.
6. Save your changes.
7. Click **Custom Definitions** and open the context definition that you created.
8. Click **Map Data**.
9. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/dropdown_icon.png) next to MapCartValueLoyaltyObjectField and select **Edit**.
10. Select Mark as Default and click **Map**.
    
    Context Mapping opens in a new tab.
11. Go back to the Context Definitions list view.
12. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/dropdown_icon.png) next to the context definition you created and select **Activate**.

#### See Also

- [_Salesforce Help_: Extend Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&type=5&language=en_US)