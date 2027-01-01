---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 288dce53257dc1557decf27e836cad29302e8e0b46c4e9a8a365dd344ee43a75
title: Example Visit Recommendation Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07ff63e5ba45d4d92e124e474202235fd81fe4b2b4eea3b8b64c1311dfe53e4a
description: Here’s an example to show how an admin can create a visit recommendation strategy in a Salesforce org.
products:
  - Consumer Goods
release: "264"
---
# Example Visit Recommendation Strategy

Here’s an example to show how an admin can create a visit recommendation strategy in a Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

For example, the admin wants to create a strategy where visits are recommended for stores associated with the Northern Trail Outfitters account. Visit recommendations must be created for high priority flagship stores.

1. From Setup, in the Quick Find box, enter Next Best Action, and select **Next Best Action**.
2. Click **New Strategy**.
3. Enter this information:
    - Name: Store Visit Recommendation Strategy
    - API Name: Store\_Visit\_Recommendation\_Strategy
4. Click **Done**.
5. Drag the Load element onto the canvas.
6. Provide these details:
    
    - Name: Load Store Records for Northern Trail Outfitters
    - API Name: Load\_Store\_Records\_for\_Northern\_Trail\_Outfitters
    - Object: **Retail Store**
    - Condition Requirements: **All Conditions Are Met**
    - Conditions:
        - Field: AccountId
        - Operator: **Equals**
        - Value: 001x0000004Ijv7AAA
            
            The value is the account ID of Northern Trail Outfitters' Account record.
    
    ![Load element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/visit_recommendation_load.png)
7. Click **Done**.
8. Drag the Map element onto the canvas.
9. Provide these details:
    - Name: Map Store Records for Recommendations
    - API Name: Map\_Store\_Records\_for\_Recommendations
    - In the Map Values to Fields section, provide these details:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80107e162">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80107e164">Value</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80107e166">Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e162 "><kbd>ActionReference</kbd></td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e164 ">
                      <p><kbd>"Run_Einstein_Visit_Recommendations_Strategy"</kbd></p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This
                            value is the API name of the flow that the admin has already created to
                            run this strategy.</div>
                        </div>
                      </div>
                    </td>
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e166 ">Text</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e162 "><kbd>StoreId</kbd></td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e164 ">
                      <p><kbd>Id</kbd></p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Id uniquely identifies each store
                            for which recommendations must be provided.</div>
                        </div>
                      </div>
                    </td>
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e166 ">Text</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e162 "><kbd>Description</kbd></td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e164 "><kbd>"Recommendations provided for retail store
                        visits"</kbd></td>
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e166 ">Text</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e162 "><kbd>Reasons</kbd></td>
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e164 "><kbd>"High priority store&amp;Flagship store"</kbd></td>
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d80107e166 ">Text</td>
                  </tr>
                </tbody>
              </table>![Map element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/visit_recommendation_map.png)
10. Click **Done**.
11. Drag the Map element after the Load element.
12. Drag the Filter element onto the canvas.
13. Provide these details:
    
    - Name: Filter Specific Stores
    - API Name: Filter\_Specific\_Stores
    - When to Execute Filter: **Any Condition is Met**
    - First condition:
        - Resource: Priority
        - Operator: **Equals**
        - Value: High
    - Second condition:
        - Resource: StoreType
        - Operator: **Equals**
        - Value: Flagship Store
    
    ![Filter elment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/visit_recommendation_filter.png)
14. Click **Done**.
15. Drag the Map element after the Map element.
16. Save the strategy.