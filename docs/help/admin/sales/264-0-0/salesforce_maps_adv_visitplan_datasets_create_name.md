---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ba99f697964ea7a17b3531b3f3b24cf2f08132ce4917f3654d4109a6616c8b
title: Name Your Dataset and Select a Routable Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_create_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cddb0a4b1b50fee372d1f440187e932cdd3071ca6582d46f1c486e7113144e2
description: To generate routes in Salesforce Maps Advanced, every dataset in a visit plan requires a routable object. Routable object records represent the customer locations reps visit, such as accounts.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Name Your Dataset and Select a Routable Object

To generate routes in Salesforce Maps Advanced, every dataset in a visit plan requires a routable object. Routable object records represent the customer locations reps visit, such as accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that you’ve created at least one base object in Salesforce Maps.
2. On the Maps Advanced Visit Plans tab, in the New Plan wizard, click **Prioritize Data Sets**.
3. Click **Create a DataSet**.
4. In the dataset wizard, enter a name and description for your dataset.
5. Under Base Object, select the routable object that contains the location data that you want to use in your visit plan. If you don’t see the routable object that you want, you can create a custom routable object.
    
    ![Dataset wizard page showing Account name and base object selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/dataset.png)
6. Click **Next**.
    
    User assignments and record filters appear in the dataset wizard.

#### See Also

- [Create a Custom Routable Object](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customroutable.htm&release=264.0.0&type=5 "Salesforce Maps Advanced comes with the following standard routable objects: accounts, cases, contacts, leads, and opportunities. If you want to use a different object containing location data for your customers, create a custom routable object.")