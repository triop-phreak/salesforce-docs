---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fe8d7adba66e6d4f1165e831592efe5bd91bb8ad18d16fafa7191f462b7433a
title: Configure Access to Revenue Management Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_data_cloud_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_data_cloud_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a13eb3a8f9e33480a526e5d74a99fc68ed86aa13584f20331cea17c3af966ee1
description: Assign permissions to view and manage Revenue Management Intelligence.
products:
  - Revenue Cloud
release: "264"
---
# Configure Access to Revenue Management Intelligence

Assign permissions to view and manage Revenue Management Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions
              with Revenue Cloud.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To use the Billing Analytics feature, you must have the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Advanced license and the Revenue
                  Cloud Billing license</a> of Revenue Cloud. Contact your Salesforce account
                executive for more information.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107451e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e82 ">To ingest objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e82 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p>View All Records and Read permission on the object being ingested.</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud Salesforce Connector</p>
            </td>

          </tr>
        </tbody>
      </table>

In your Salesforce org, assign Read and View All permissions to the Data Cloud Salesforce Connector permission set to ingest data from different functional areas of Revenue Cloud.

1. From Setup, in the Quick Find box, enter Permission Sets and select **Permission Sets**.
2. Select **Data Cloud Salesforce Connector**.
3. To update the system settings to ingest Revenue Cloud data, select **System Permissions**.
4. Select **Edit**.
5. To ingest Salesforce Pricing data, enable access to the these system permissions.
    1. Salesforce Pricing: Run time user
    2. Create Orders from Quotes
    3. Manage Revenue Cloud
6. To ingest Dynamic Revenue Orchestrator data, enable access to the **System Administrator access for DRO** system permission.
7. To ingest Billing data, enable access to these permission sets.
    1. Configure Billing Settings
    2. Create Orders from Quotes
    3. Manage Billing
    4. Manage Billing Access
    5. Manage Revenue Cloud
    6. Run Data Processing Engine Definitions for Billing
    7. View All Data
    8. View All Fields (Global)
8. Save your changes.
9. To grant Read and View All Records permissions to all objects and fields in the Revenue Management Intelligence data kit, from Apps, select **Object Settings**.
10. Select the object that you want to ingest into Data 360.
11. To change the object permissions, select **Edit**.
12. Under Object Permissions, select the **Read** and **View All Records** permissions for the object.
13. Under Field Permissions, select **Read Access** for all the fields associated with the object.
14. Save your changes.
15. Similarly, modify the permissions for all the objects that you want to ingest into Data 360.

Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107451e353">object type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107451e356">name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107451e359">functional area</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e353 ">Data Model Object (DMOs)</td>

            <td data-label="name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e356 ">
              <ul>
                <li> Accounts</li>

                <li>Asset, Asset Actions</li>

                <li>Asset Action Sources</li>

                <li>Asset State Periods</li>

                <li>Categories, Cost Books</li>

                <li>Cost Book Entries</li>

                <li>Currency Types</li>

                <li>Orders</li>

                <li>Order Products</li>

                <li>Price Books, Products</li>

                <li>Product Category Products</li>

                <li>Product Selling Models</li>

                <li>Quotes</li>

                <li>Quote Line Items </li>

                <li>Users</li>

              </ul>
            </td>

            <td data-label="functional area" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e359 ">Salesforce Pricing</td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e353 ">Data Model Object (DMOs)</td>

            <td data-label="name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e356 ">
              <ul>
                <li>Fulfillment Step Dependencies</li>

                <li>Fulfillment Steps</li>

                <li>Fulfillment Step Sources</li>

                <li>Sales Transaction Fulfillment Requests</li>

              </ul>
            </td>

            <td data-label="functional area" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e359 ">Dynamic Revenue Orchestrator</td>

          </tr>
          <tr class="">
            <td data-label="object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e353 ">Data Model Object (DMOs)</td>

            <td data-label="name" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e356 ">
              <ul>
                <li>Accounting Periods</li>

                <li>Billing Milestone Plans</li>

                <li>Billing Milestone Plan Items</li>

                <li>Billing Policies</li>

                <li>Billing Schedules</li>

                <li>Billing Schedule Groups</li>

                <li>Billing Treatments</li>

                <li>Billing Treatment Items</li>

                <li>Billing Schedule Group Relationships</li>

                <li>Capture Payments</li>

                <li>Credit Memos</li>

                <li>Credit Memo Lines</li>

                <li>Credit Memo Line Taxes</li>

                <li>Invoices, Invoice Address Groups</li>

                <li>Invoice Batch Runs</li>

                <li>Invoice Documents</li>

                <li>Invoice Lines</li>

                <li>Invoice Line Taxes</li>

                <li>Legal Entities</li>

                <li>Legal Entity Accounting Periods</li>

                <li>Payments, Payment Terms</li>

                <li>Payment Term Items</li>

                <li>Revenue Transaction Error Logs</li>

                <li>Tax Policies</li>

                <li>Tax Treatments</li>

              </ul>
            </td>

            <td data-label="functional area" class="slds-cell-wrap" style="vertical-align:top;" headers="d107451e359 ">Billing</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.