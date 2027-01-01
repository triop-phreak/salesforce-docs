---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b6199e466a49e9ce01233e727ed776c5a4e372dffa36dd7f153eca52c8ac83c
title: Prioritize Datasets in Salesforce Maps Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_prioritize.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_prioritize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2285d4a030dedc48cf1b43eb0a5eb10804f9a0e48a1caabd50cb69dc7340e4b3
description: You can prioritize certain customer visits over others, which increases the likelihood that they’re scheduled sooner and reps meet visit targets earlier. For example, if you have accounts that have different visit targets than leads, create a separate dataset, and make it the highest priority.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Prioritize Datasets in Salesforce Maps Advanced

You can prioritize certain customer visits over others, which increases the likelihood that they’re scheduled sooner and reps meet visit targets earlier. For example, if you have accounts that have different visit targets than leads, create a separate dataset, and make it the highest priority.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that you've created at least two datasets in your visit plan. (You can clone an existing dataset by clicking the three vertical dots next to the dataset and selecting **Clone**.)
2. For each dataset, confirm that you've filtered records by a field that indicates priority. For example, you have a Tier field in your Retail Store routable object. You create three datasets, each with filter criteria that includes only records with Tier equal to 1, 2, or 3, respectively.
3. On the Maps Advanced Visit Plans tab, in the New Plan wizard, click **Prioritize Data Sets**.
4. Drag datasets to the position that reflects the priority that you want. To make datasets equal in priority, put them in the same row.
    
    ![Prioritize Data Sets page showing the Accounts dataset as higher priority than the Standard Accounts dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/datasets_prioritize.png)
5. Click **Next**.
    
    Assign Users appears in the visit plan wizard.

#### See Also

- [Name Your Dataset and Select a Routable Object](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_name.htm&release=264.0.0&type=5 "To generate routes in Salesforce Maps Advanced, every dataset in a visit plan requires a routable object. Routable object records represent the customer locations reps visit, such as accounts.")