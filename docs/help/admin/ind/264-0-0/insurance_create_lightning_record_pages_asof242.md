---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 304216e147cfce2ab1d78a479c18702ee0fca79521cdcc84a0d7ffa864742738
title: Create Lightning Record Pages for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_lightning_record_pages_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_lightning_record_pages_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a83aa26fc32372e35f0321c1c9ca2e622182c7c2971e02d51d75cb260429fff
description: Create the Lightning record pages that apply to Insurance and Insurance Industries Extension orgs.
products:
  - Insurance
release: "264"
---
# Create Lightning Record Pages for Insurance

Create the Lightning record pages that apply to Insurance and Insurance Industries Extension orgs.

1. From Setup, use Quick Find to find and select Lightning App Builder.
2. Click **New**.
3. Select **Record Page**, then click **Next**.
4. For **Label**, enter a unique, descriptive name. For example:
    
    - Claim Product Record Page
    - Product Record Page
    - Product Class Record Page
    - Product Coverage Record Page
    - Product Spec Record Page
    
    For **Object**, enter Product. Then click **Next**.
5. For the page template, click **Clone Salesforce Default Page**, and then select **Grouped View Default**. Then click **Finish**.
6. Click the **Tabs** component, then click **Add Tab**.
    
    ![​Tabs​ component and Add Tab​​ button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/appbuilder_tabs.png)
    
    Add the custom tabs that belong on the page. Here are the typical ones.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344698e164"> Record Page </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344698e167"> Custom Tabs </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e164 "> Claim Product </td>

                <td data-label="Custom Tabs" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e167 "><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303247904048128"><!-- --></a>
                  <ul id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303247904048128">
                    <li> Injuries </li>

                    <li> Properties </li>

                    <li> API </li>

                    <li> Rules </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e164 "> Product </td>

                <td data-label="Custom Tabs" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e167 ">
                  <ul>
                    <li> Coverages </li>

                    <li> Insured Items </li>

                    <li> Rating Facts </li>

                    <li> Attributes </li>

                    <li> Rules </li>

                    <li> Surcharges </li>

                    <li> Simulate </li>

                    <li> API </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e164 "> Product Class </td>

                <td data-label="Custom Tabs" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e167 "><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303248597257004"><!-- --></a>
                  <ul id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303248597257004">
                    <li> Coverages </li>

                    <li> Insured Items </li>

                    <li> Rating Facts </li>

                    <li> Attributes </li>

                    <li> Rules </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e164 "> Product Coverage </td>

                <td data-label="Custom Tabs" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e167 "><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303247904669902"><!-- --></a>
                  <ul id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303247904669902">
                    <li> Attributes </li>

                    <li> Surcharges </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e164 "> Product Spec </td>

                <td data-label="Custom Tabs" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e167 "><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303248594691116"><!-- --></a>
                  <ul id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_itemizedlist-idm3303248594691116">
                    <li> Attributes </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
7. Find the **Vlocity Cards** component and drag it to a custom tab. Then define the appropriate **Layout Name** and **Custom Visualforce Page**. Do this for each custom tab.
    
    ![Illustrates the Vlocity Cards component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/appbuilder_record_props.png)
    
    Here are the values for each type of record page.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344698e342"> Record Page </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344698e345"> Tab </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344698e348"> Properties </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d344698e342 "> Claim Product </td>

                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> Injuries </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-claims-injuries-admin-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968445014"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968445014"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceClaimsInjuriesAdmin</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> Properties </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-claims-properties-admin-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968509598"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968509598"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceClaimsPropertiesAdmin</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> API </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-methods-helper</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968560968"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968560968"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductMethodsHelper</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> Rules </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-rules</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968623836"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303247968623836"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductRules</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d344698e342 ">
                  <p style="margin-bottom:0;">Product</p>
                </td>

                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> Coverages </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-coverage-container</kbd></p>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceCoverages</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 "> Insured Items </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p><strong class="uicontrol">Layout Name</strong>: <kbd>ins-insured-items-container</kbd></p>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceInsuredItems</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Rating Facts </p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303246592490886"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303246592490886"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-rating-fact-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3304869888736328"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3304869888736328"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceRatingFact</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Attributes </p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3306493184981770"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3306493184981770"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-attributes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3308116481227212"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3308116481227212"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductAttributes</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Rules </p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3309739777472654"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3309739777472654"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-rules</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33011363073718096"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33011363073718096"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductRules</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Surcharges </p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33012986369963538"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33012986369963538"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-taxes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33014609666208980"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33014609666208980"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceTaxesAdmin</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Simulate </p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33016232962454422"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33016232962454422"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-rating-output-input-map</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33017856258699864"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33017856258699864"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductRatingMap</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">API</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33019479554945306"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33019479554945306"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-methods-helper</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33021102851190748"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33021102851190748"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductMethodsHelper</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d344698e342 ">
                  <p style="margin-bottom:0;">Product Class</p>
                </td>

                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Coverages</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597519598"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597519598"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-coverage-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597541664"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597541664"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceCoverages</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Insured Items</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597641066"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597641066"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-insured-items-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597662550"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597662550"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceInsuredItems</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Rating Facts</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597780184"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597780184"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-rating-fact-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597802204"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597802204"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceRatingFact</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Attributes</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597872690"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597872690"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-attributes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597889630"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597889630"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductAttributes</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Rules</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597983550"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248597983550"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-rules</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248598003202"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248598003202"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductRules</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d344698e342 ">
                  <p style="margin-bottom:0;">Product Coverage </p>
                </td>

                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Attributes</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33022726147436190"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33022726147436190"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-attributes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33024349443681632"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33024349443681632"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductAttributes</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Surcharges</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33025972739927074"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33025972739927074"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-taxes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33027596036172516"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm33027596036172516"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceTaxesAdmin</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e342 ">
                  <p style="margin-bottom:0;">Product Spec</p>
                </td>

                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e345 ">
                  <p style="margin-bottom:0;">Attributes</p>
                </td>

                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d344698e348 ">
                  <p id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248594528768"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248594528768"><!-- --></a><strong class="uicontrol">Layout Name</strong>: <kbd>ins-product-attributes-container</kbd></p>
                  <p style="margin-bottom:0;" id="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248594548318"><a name="insurance_create_lightning_record_pages_asof242__uuid-e6d591f9-c095-f721-64a3-b0d705ad8ff8_para-idm3303248594548318"><!-- --></a><strong class="uicontrol">Custom Visualforce Page</strong>: <kbd>InsuranceProductAttributes</kbd></p>
                </td>

              </tr>
            </tbody>
          </table>
    
    Lightning record pages are now configured in your org. Activate them to make them available to users. See [Activate the Lightning Record Pages You Create](https://help.salesforce.com/s/articleView?id=ind.insurance_activate_the_lightning_record_pages_you_create.htm&release=264.0.0&type=5 "To make Lightning record pages available to your users, activate them. You can activate a page when you save it for the first time or later using the Activation button.").