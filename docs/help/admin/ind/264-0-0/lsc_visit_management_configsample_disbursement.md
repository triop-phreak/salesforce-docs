---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ea914c27979827374453d33313aa3c3c7637084916bd3923f5a9c528c666034
title: Configure Sample Disbursement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configsample_disbursement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configsample_disbursement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18ad060ef3b22166c3de927dae2ff5f0f140f497262c35ddaf64943bac9e37e9
description: Configure sample disbursement so field reps can record physical samples provided to health care professionals during visits.
products:
  - Life Sciences
release: "264"
---
# Configure Sample Disbursement

Configure sample disbursement so field reps can record physical samples provided to health care professionals during visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d236597e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236597e71 ">Modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236597e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236597e71 ">Access the Admin Console to configure sample settings and activate trigger
              handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236597e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

- Set up sample products in the Product and Life Science Marketable Product objects with an allowed distribution method of **Drop** or **Drop and Ship**. For each product, populate the **Parent Product** field with the parent Brand-type Life Science Marketable Product record. Only products with a parent Brand-type record appear in the Samples sidebar during a visit.
- Set up inventory with Product Item records.
- If managing batches, set up Production Batch and Product Batch Item records.

1. From the object management settings for visits, go to **Page Layouts**.
2. Add the **Product Disbursements** related list to the visit page layout and the visit record page layout.
    
    Adding the related list to the visit page layout enables the Samples sidebar menu.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Users who edit or save visits on the desktop site need Read access to certain fields on the Product Disbursement and Production Batch objects, even when they don't record samples. See [Field Access Required to Save a Visit](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_engagement_page.htm&release=264.0.0&type=5).
3. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Visit Administration** | **Visit Settings** | **Samples and Items Settings**.
4. In **HCO Types Allowed for Samples and Items**, enter the API names of business account record types eligible to receive samples, separated by semicolons.
5. Turn on **Require batch number** and **Show expired batches** based on your business requirements.
6. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
7. Activate these trigger handlers: **ProductDisbursementInventoryOpCreation** and **ProductDisbursementSubmitLockHandler**.
    
    Object lock handlers apply only to the desktop site because the Salesforce mobile app includes this logic natively.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")