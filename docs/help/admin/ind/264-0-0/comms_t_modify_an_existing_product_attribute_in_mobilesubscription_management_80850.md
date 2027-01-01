---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c328aab2f006f981ad8a31d3530ea7333cfc2bac27e5293364468b2b2c7c502
title: Modify an Existing Product Attribute in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_modify_an_existing_product_attribute_in_mobilesubscription_management_80850.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_an_existing_product_attribute_in_mobilesubscription_management_80850.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e14481cc2f6abfc4a602f79a3137c483708fd8eb9882218eeb28a140811b369
description: Consider a scenario where you want to use most of the existing product model as it is, but you need to make a change in one of the product attributes. For example, let's say you want to change an attribute of the mobile services used in the Manage Features workflow.
products:
  - Communications
release: "264"
---
# Modify an Existing Product Attribute in Multiplay Subscription Management (Managed Package)

Consider a scenario where you want to use most of the existing product model as it is, but you need to make a change in one of the product attributes. For example, let's say you want to change an attribute of the mobile services used in the Manage Features workflow.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Make the required changes to the product attribute.
    1. Go to the App Launcher. Under All Items, click **Vlocity Product Console**.
    2. Under Foundation, go to **Attribute** and click the search icon.
    3. Enter a search string or just click the search icon again to display all attributes.
    4. Go to the attribute that you want to update and click the edit icon.
    5. Update the attribute as required and save your changes.
    6. Run the EPCProductAttribJSONBatchJob. See [Run the EPCProductAttribJSONBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_run_the_epcproductattribjsonbatchjob.htm&language=en_US).
2. Run the cacheable API jobs to update the cache with the updated product attributes.
    1. In the App Launcher, go to All Items and click **Vlocity CMT Administration**.
    2. Under Admin Console, click **Cacheable API Jobs**.
    3. Go to **LOAD API METADATA** and click **Start**.
    4. Next, update the API metadata to add required parameters in the GetOffers record.
    5. In the App Launcher, go to All Items and click **Vlocity API Metadata**.
    6. Go to the **GetOffers** API and click the metadata name.
    7. On the Details tab, go to **API Params** and click the edit icon.
    8. Replace the existing parameters with {"productFields":\["Family", "vlocity\_cmt\_\_Type\_\_c", "vlocity\_cmt\_\_SubType\_\_c"\]} and click **Save**.
    9. Switch back to Vlocity CMT Administration subtab. Go to **DELETE EXPIRED API CACHE** and click **Start**.
    10. When the Delete Expired API Cache job completes, run the **POPULATE API CACHE** job.
    11. Select all and click **OK**.
3. Update the custom metadata records.
    1. In **Quick Find**, enter Custom Metadata and click **Custom Metadata Types**.
    2. Go to **VPL Abstraction Layer Setup** and click **Manage Records**.
    3. In the list of metadata records, go to the record that you want to update and click **Edit**.
    4. Make the required updates and click **Save**.
4. The updated product attribute won't be available for existing subscriptions or assets. To test that the updated attribute is available for new subscriptions and assets, add a new subscriber and then run the Manage Features workflow. See [Add New Subscribers Using Guided Selling in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_new_subscribers_using_guided_selling_in_mobilesubscription_management_68263.htm&release=264.0.0&type=5 "Your agents can guide new subscribers through the journey of selecting and purchasing an offer.") and [Manage Features as an Agent in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_features_as_an_agent_in_mobile_subscriptionmanagement_68603.htm&release=264.0.0&type=5 "Agents can activate or deactivate various mobile subscriptions on behalf of a subscriber.").