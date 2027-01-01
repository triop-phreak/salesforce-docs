---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7605188603402f6615d4eb48f840bfed7de0c494a54cdda375d4d4fc8a398b7f
title: Prerequisites for Creating a Planogram Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_prereq_plano_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_prereq_plano_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35912bf4b76ef0d16485aedd5f7d861241b58794f3efbd7fb326a79242eadc1a
description: Before you create an planogram check task type, you must create and associate these records.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites for Creating a Planogram Check

Before you create an planogram check task type, you must create and associate these records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- Create an Image record in the Image object representing the planogram at a store.
- Associate these to a Retail Store:
    - Products.
    - In-Store Locations: Associate every in-store location with an In-Store Location Category.
    - Association the Product to the In-Store Location
    - Associate the Image to the In-Store Location
- Associate the Retail Store to a Retail Store Group.
- Define these while creating a Retail Store KPI:
    - Retail Store Group: Select the Retail Store Group that you have associated with the Retail Store.
    - In-Store Location Category: Select the In-Store Location Category to which the Image is associated. The In-Store Location Category sets up the link between an In-Store Location of a Retail Store and the Retail Store KPI.
    - Assessment Indicator Definition for Product or Product Category at the same In-Store Location Category.
    - Planogram: Select the Image record.
    - KPI Type: Depends on the Assessment Indicator Definition.
        - For product facing or empty shelves related Assessment Indicator Definitions, select **Facings**.
        - For share of shelf related Assessment Indicator Definitions, select **Share of Shelf**.
        - For availability of stock related Assessment Indicator Definitions, select **Out of Stock**.