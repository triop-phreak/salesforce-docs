---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2783e792fa5ad00c5f2470eca344b2061bdf2f22081692963529544789b05432
title: Create and Configure a CSV-Based Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_and_configure_a_csv_based_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_and_configure_a_csv_based_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffa95bd77dc5c03048b9a1c36b7e416d95e7e5124e987cf6387372a371514921
description: You can use CSV-based decision tables to manage medium-scale pricing logic. After you create them, map these decision tables to a pricing recipe and use them in your pricing procedures.
products:
  - Revenue Cloud
release: "264"
---
# Create and Configure a CSV-Based Decision Table

You can use CSV-based decision tables to manage medium-scale pricing logic. After you create them, map these decision tables to a pricing recipe and use them in your pricing procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182890e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182890e82 ">To create and manage decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182890e82 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note All CSV-based decision tables created after the Usage 262 upgrade are automatically versioned.

- **[CSV-Based Decision Table Limitations](https://help.salesforce.com/s/articleView?id=ind.pricing_csv_based_decision_table_limitations.htm&release=264.0.0&type=5)**  
    Before configuring a CSV-Based Decision Table, keep these points in mind.

#### See Also

- [Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&language=en_US)

## Create the Decision Table

1. From the App Launcher, find and select **Lookup Tables**.
2. Select **Decision Table**, and click **New**.
3. Specify the basic details, and select **Pricing** as the application usage.
4. Select **Advanced** as the Decision Table Type.
5. For the Source Object, select **CSV**.
6. Define your input columns, such as Product and Price Book, and then define your output columns, such as Unit Price and Discount.
7. Click **Save**.

## Upload Data to the Decision Table 

When you save the decision table, Salesforce Pricing creates a single, inactive version by default. For steps to upload CSV data for the decision table, see [Add CSV Data to Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&language=en_US&type=5).

## Activate and Map the Decision Table

1. After the data uploads successfully, activate the decision table version.
2. Go to Pricing Recipes, and select the recipe that you want to modify (for example, Price Adjustment Matrix).
3. Map your new CSV-based decision table to the recipe by specifying the relevant input, output, and discount type columns.
4. Save your changes. You can now select this decision table within the elements of your pricing procedure.