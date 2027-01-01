---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6975a1fb3f37ada9525b4702ab9c1f541b9090edc1571f8a4a4f496077c33b72
title: Specify Promotional Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_datasets_create_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdb212959b039a058bd3a080681f7e96c60d7d95ffd1188731219c0e8fbb1edc
description: To support customer promotions in Salesforce Maps Advanced, prioritize visits to customers within a particular timeframe. This timeframe is in addition to the visit frequency requirements specified in the dataset. By default, one additional visit is scheduled to the customer location during the promotional window.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Specify Promotional Periods

To support customer promotions in Salesforce Maps Advanced, prioritize visits to customers within a particular timeframe. This timeframe is in addition to the visit frequency requirements specified in the dataset. By default, one additional visit is scheduled to the customer location during the promotional window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that your routable object, or an object that looks up to your routable object, contains fields that represent your promotion start and end dates. If you require more than one additional visit during the promotion, confirm that your object contains numeric fields that represent the minimum and maximum days between promotional visits.
2. In the dataset wizard, under Promotional Window, select the routable object that contains the start and end date fields that you want to use.
    
    ![Promotional Window page in the dataset wizard with no selections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/dataset8.png)
3. From the Field list, select the field that relates the promotional window object to the routable object. If you selected the routable object in the previous step, leave this field blank.
4. From the Start Date and End Date lists, select the fields that correspond to the promotional window start and end dates.
5. If you require two or more additional visits during the promotional window, select **More than 1 visit is required within the Promo period**.
    1. Check that you have two numeric fields in the promotional window object that represent the minimum and maximum days between promotional visits.
    2. Select those fields in Minimum Days Between Visits and Maximum Days Between Visits.
6. Click **Next**.
    
    Prioritize Data Sets appears in the visit plan wizard.

When reps generate routes, Salesforce Maps Advanced schedules additional visits within the promotional period. If the rep already met minimum days between visits or exceeded the visit target, the system still attempts to schedule a visit to the location within the promotional period dates.