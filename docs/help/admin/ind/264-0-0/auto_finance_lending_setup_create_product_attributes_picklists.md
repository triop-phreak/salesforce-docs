---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 711b99609aec70ac8b122afa059bafcd83fe96c2ce11acff5997cd15e75bc1b8
title: Create Attribute Picklists for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_product_attributes_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_attributes_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4acc287055d41e54c7f2620d3c3af2817351758af2a3a44123a3ab1190e5106
description: Create an attribute picklist and its related values for product attributes of data type Picklist. For example, loan term or lease term is a picklist-type attribute with possible values of 12 months, 24 months, or 48 months. The attribute values you specify are displayed as options to a customer or an agent and also used to calculate the offers during the application intake process.
products:
  - Automotive
release: "264"
---
# Create Attribute Picklists for Vehicle and Asset Lending

Create an attribute picklist and its related values for product attributes of data type Picklist. For example, loan term or lease term is a picklist-type attribute with possible values of 12 months, 24 months, or 48 months. The attribute values you specify are displayed as options to a customer or an agent and also used to calculate the offers during the application intake process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94657e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94657e63 ">To create attribute picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94657e63 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher select **Product Catalog Management**, then click **Attribute Picklists**.
2. On the attribute picklists list view page, click **New**.
3. Enter name as LoanTerm.
4. Select status as **Active**.
5. Select data type as **Text**.
6. Save your changes.
7. Open the LoanTerm record.
8. Click the **Related** tab.
9. On the Attribute Picklist Values section, click **New**.
10. Enter these values.
    1. Name: 12 months
    2. Status: **Active**
    3. Code: 12
    4. Display Value: 12
    5. Sequence: 1
11. Save your changes.
12. Repeat the steps 10-11 to create additional values such as 24 months, 36 months, or 48 months in corresponding sequence.