---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23befcf81e6839d2855f1c47101562b83ed87501c544514309362860cae6311
title: Enable Order Management Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_analytics_connect_data360.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_analytics_connect_data360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429f42058b897efdffbde3c2850b030f5de2a04b634ec01e0fc917540f85213a
description: Connect your org’s Data 360 license to Order Management to access the Analytics dashboard and create and view calculated insights.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable Order Management Analytics

Connect your org’s Data 360 license to Order Management to access the Analytics dashboard and create and view calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before turning on Order Management Analytics, review the prerequisites and necessary data stream set up to connect Data 360, Commerce, and Order Management. See [Order Management Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_analytics_overview.htm&release=264.0.0&type=5 "The Order Management Analytics dashboard provides key metrics across the order fulfillment lifecycle. Use AI-generated insights to enhance decision making for your order management operations with real-time, unified data. Create data streams to bring Order Management data into Data 360. Then connect your Data 360 license to Order Management to create calculated insights for order fulfillment performance."). Conveniently create data streams between Order Management and Data 360 by using data kits. See [Share Data Using Order Management File-Based Data Kits](https://help.salesforce.com/s/articleView?id=commerce.om_share_data_using_om_data_kits.htm&language=en_US).

After you deploy the Order Management data kit, make sure the necessary data streams and data model objects (DMOs) are present.

To view data streams, from Data Cloud, open the **Data Streams** tab. Make sure that these data streams are present:

- Location
- LocationGroup
- LocationGroupAssignment
- Product2
- ProductCategory
- ProductCategoryProduct
- ProductCatalog
- FulfillmentOrder
- OrderItemSummary

To view DMOs, from Data Cloud, open the **Data Model** tab. Make sure these DMOs with their required fields are present and mapped to the correct data streams.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41564e113">Data model object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41564e116">Mapped Data Stream</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41564e119">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Fulfillment Order</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">FulfillmentOrder</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>CreatedDate</li>

                <li>ProcessingTimeInMinutes</li>

                <li>FulfilledFromLocationId</li>

                <li>SalesOrderId</li>

                <li>FulfillmentStatus</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Location</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">Location</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>Name</li>

                <li>DefaultProcessingTime</li>

                <li>DefaultProcessingTimeUnit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Product Category</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">ProductCategory</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>Name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Goods Product</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">Product2</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>Name</li>

                <li>ProductSKU</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Sales Order Product</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">OrderItemSummary</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>SalesOrderId</li>

                <li>SalesOrderProduct</li>

                <li>SalesOrderProductType</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">Product Category Product</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">ProductCategoryProduct</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ProductId</li>

                <li>ProductCategoryId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">LocationGroup</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">N/A</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>LocationGroupName</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">LocationGroupAssingment</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">N/A</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>LocationId</li>

                <li>LocationGroupId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data model object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e113 ">ProductCatalog</td>

            <td data-label="Mapped Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e116 ">N/A</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d41564e119 ">
              <ul>
                <li>ID</li>

                <li>Name</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup in the Quick Find box, search for Order Management, then find and select **Setup** under the Order Management feature settings.
2. Under Data 360 for Order Management, select a data space as your data source.
    
    Select the data space that contains the necessary data streams to create calculated insights. After you turn on the connection, Data 360 generates calculated insights in the background.
3. Activate the connection. To select a different dataspace after enabling the connection, first turn off the connection, then select a new data space.
    
    After you activate the connection, calculated insights generate based on historical order data, which is automatically updated every 24 hours. The first calculated insight populates on your analytics dashboard at 12:00 AM UTC.
4. (Optional) To run your calculated insights immediately, publish it in Data Cloud.
    1. From the App Launcher, enter Data Cloud, then select **Calculated Insights**.
    2. Select the Order Management Analytics calculated insight.
    3. From the dropdown menu, click Publish Now.
5. Add analytics picklist values to the GoalDefinition object.
    
    This step makes sure that Order Management insights get stored and generated correctly.
    
    1. From Setup, go to the Object Manager.
    2. Find and select the GoalDefinition object.
    3. From Field & Relationships, select **Category**, and then click **New** under Category Picklist Values.
    4. Enter OMAnalytics\_OrgGoal, and then click **Save**.
    5. From Field & Relationships, select **Usage Type**, and then click **New** under Usage Type Picklist Values.
    6. Enter GnR as a Usage Type Picklist Value, and then click **Save**.
6. (Optional) Add the Analytics tab shortcut to the navigation bar.
    1. From Order Management, expand the app navigation dropdown, and click **Edit**.
    2. Click **Add More Items**.
    3. Select **Analytics**, and then click **Add Nav Item**.
    4. Save your changes.