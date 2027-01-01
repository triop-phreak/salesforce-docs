---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6431c54fe032e70c76e06b7be15d552b6ac3b7bd128386b9edab84ad32afe3
title: Set Up Non Case-Specific and Case-Specific Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_non_case_specific_and_case_specific_components_233418.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_non_case_specific_and_case_specific_components_233418.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5e64a9a73cd23af403848ec89eb153ea65cce9bc090b623fa012922deae98ef
description: A common approach for setting up components for updating records during order fulfillment includes setting up five non-case specific artifacts only once, and then consuming them through two case-specific artifacts as you go.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Non Case-Specific and Case-Specific Components

A common approach for setting up components for updating records during order fulfillment includes setting up five non-case specific artifacts only once, and then consuming them through two case-specific artifacts as you go.

You do not need to make any changes to non-case-specific artifacts. However, this capability is not part of the product and you have to install the components manually.

## Setting Up Non Case-Specific Components

You set up these components only once.

1. Create a new field for Orchestration Item and Orchestration Item Definition objects. This field will specify which load DataRaptor to invoke during the fulfillment process.
    
    - **Name**: DataRaptor to Invoke
    - **Field name**: Dataraptor\_to\_Invoke
    - **Type**: Text
2. Create a new Custom\_AutoTaskInvokeDR Apex class using Apex code.
3. To Invoke DataRaptor, create a new Custom\_AutoTaskPostDR Apex class using Apex code.
4. Create a new InvokeDRUpsert auto-task item implementation.
    
    ![Item Implementation example: InvokeDRUpsert.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_invokedrupsert.png)
5. Import the Integration Procedure and the DataRaptor using the _Integration Procedure for DR Update.json_ datapack.

## Setting Up Case-Specific Components

You set up these components for each scenario.

1. Based on your requirements, create a DataRaptor to update or create records in Salesforce. Input for this DataRaptor is provided by the AutoTaskExtractObject Dataraptor configured previously.
    
    As a reference, you can use this sample DataRaptor that updates customer account effective date. DataRaptor input has the following format, so you can easily update one of these records.
    
    ```
    {
     "customerAccount": {
      "Name": "Eleanor Coleman Subscription 1",
      "Id": "0019E00000nP7wqQAC"
     },
     "order": {
      "Id": "8019E000000WvQGQA0",
      "OrderNumber": "00004310"
     },
     "orchestrationPlan": {
      "Name": "Plan0001322",
      "Id": "a2Q9E000000RkLoUAK"
     },
     "fulfillmentRequest": {
      "Name": "FR0011539",
      "Id": "a1j9E000000SKeuQAG"
     },
     "orchestrationItemDefinition": {
      "Id": "a2N9E000000LRDUUA4",
      "Name": "Disconnect Offer"
     },
     "orchestrationItem": {
      "Id": "a2O9E000000HUnYUAW",
      "Name": "Disconnect Offer"
     },
     "fulfillmentRequestLine": {
      "Name": "FRL0025937",
      "Id": "a1i9E000000N30NQAS",
      "productName": "Offer Provisioning RFS Spec",
      "productId": "01t9E000003AohVQAS"
     }
    }
    ```
2. Follow a standard process to configure a new auto-task in your orchestration plan definition. Note the two critical elements:
    
    - **Item Implementation**: Set to InvokeDRUpsert
    - **Dataraptor to Invoke**: Set to your case-specific DataRaptor as indicated in the previous step.
        
        ![Orchestration Item Definition example: Update Target MDN.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_update_target_mdn.png)

## Results

The components are created.