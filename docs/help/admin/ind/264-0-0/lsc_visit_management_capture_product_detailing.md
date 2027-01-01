---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a01912148a7c5d60adff0d1d1e03b42943a2f294f097fc35673682548f9d581
title: Capture Product Detailing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_capture_product_detailing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_capture_product_detailing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6544a1130243521f29ae4dc0d36cd56abaf5e4489ad74d74345a973456df2e2
description: Configure product detailing so field reps can record products, messages, and reactions during visits. Set up related lists, admin settings, and trigger handlers.
products:
  - Life Sciences
release: "264"
---
# Capture Product Detailing

Configure product detailing so field reps can record products, messages, and reactions during visits. Set up related lists, admin settings, and trigger handlers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186991e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186991e71 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186991e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186991e71 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186991e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure that products are set up in LifeSciMarketableProduct and aligned to territories.

1. From the object management settings for visits, go to **Page Layouts**.
2. Add the **Provider Visit Product Detailings** related list and the **Provider Visit Detailing Product Messages** related list to the layout.
    
    The Provider Visit Product Detailings list enables the sidebar menu. The Provider Visit Detailing Product Messages list enables the Messages subsections within the Product Details card.
3. From the App Launcher, find and select **Life Sciences Commercial**.
4. Select **Admin Console**, and then select **Visit Administration**.
5. Select **Visit Settings**.
6. In the Product Detailing Settings section, enable **Show recent details and product selector** and **Discuss off-label products**.
7. Return to the Admin Console and select **Trigger Handler Administration**.
8. Activate these trigger handlers: **ProviderVisitProdDtlNameHandler**, **ProviderVisitProdDtlLockHandler**, and **ProviderVisitDtlProductMsgLockHandler**.
    
    The object lock handlers apply only to the desktop site. For the mobile app, this logic is built in.
9. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")