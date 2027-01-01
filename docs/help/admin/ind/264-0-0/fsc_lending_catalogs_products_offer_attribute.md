---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa38104b54e79c3291020e4740606a53a8dbb76e6ae8e645227317be02e46604
title: Create Offer Validity Attribute for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_offer_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_offer_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10bc5a8eecdbecd888786766cfe8fdb8d37ab8f4507d6d96a1988240b8519dec
description: Use the OfferValidPeriod product attribute to configure the validity in days for an offer generated for a product. When the OfferValidPeriod attribute is configured for the product, the pricing engine uses the OfferValidPeriod attribute and populates the offer's valid start date and end date.
products:
  - Financial Services
release: "264"
---
# Create Offer Validity Attribute for Digital Origination for Lending

Use the OfferValidPeriod product attribute to configure the validity in days for an offer generated for a product. When the OfferValidPeriod attribute is configured for the product, the pricing engine uses the OfferValidPeriod attribute and populates the offer's valid start date and end date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184900e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184900e69 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

Create an attribute that defines how long a loan offer remains valid. For example, set a validity period for personal loan offers so that applicants know when an offer expires.

1. From the App Launcher select **Product Catalog Management**, and then click **Attribute Definitions**.
2. From the Attribute Definitions list view, click **New**.
3. In the New Attribute Definition screen, enter these field values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | OfferValidPeriod |
    | Label | Offer Valid Period |
    | API Name | OfferValidPeriod |
    | Data Type | Number |
    | Description | Offer Valid Period |
4. Save your changes.