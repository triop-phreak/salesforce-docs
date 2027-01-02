---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47928ce0b5106c757b87e774f5ca70ab927b98e3b1bf5c6444f6b03c07e75cdd
title: Customize the Retail Order Save Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/retail-order-ui-customization/retail-order-apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/retail-order-apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d3e65d882af13e101b8c1aa51abd92bf5f086f18cb02652bd50a3127764932c
products:
  - Consumer Goods
---

# Customize the Retail Order Save Process

To customize the retail order save process, create a callable Apex class as a customization hook.

1.  Log in to your Salesforce org, and go to Developer Console.

2.  Create a global Apex class that implements the `System.Callable` interface.

3.  Override the global `call` method that has these parameters.

    -   `action`: String. The behavior for the method to exhibit.
    -   `params`: Map\<String,Object\>. Arguments to be used by the specified action. The object is of type `RE_Order`. The `RE_Order` class exposes methods to access the retail order sObject. For a list of all the exposed methods, see [RE_Order Class Reference](https://developer.salesforce.com/docs/industries/retail-api/re-order-class.md).
    Here’s the Apex class structure.

    
    ```nolang
    global class <Your Callable APEX Class> implements System.Callable {
    
      global Object call(String action, Map<String, Object> params) {
        // Get the RE_Order instances from the arguments
        cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
        // Get the Order SObject
        cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();
        // Retrieve your custom state sent to UI
        String payloadString = (String) params.get('customState');
    
        // Your custom logic goes here
        return null;
      }
    }
    ```

4.  To modify the order fields, use the methods exposed by the `RE_Order` class.

    Add your customizations in the Apex class to:

    -   Create retail order records.
    -   Modify and delete existing retail order records.
    Here’s a sample Apex class that adds a custom sObject record during the order save process.

    
    ```nolang
    global class RetailOrderSaveCustomization implements System.Callable {
      public Object call(String m, Map<String, Object> params) {
        // Get the RE_Order instance
        cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    
        // Get the Order__c SObject
        cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder()
          .getRecord();
    
        /**
         * MyCustomSObject__c is a custom object and it has a Custom__c field.
         * Use append method so that this new SObject will be created as part of the order save process.
         */
        MyCustomSObject__c mySObject = new MyCustomSObject__c();
        mySObject.Custom__c = order.cgcloud__Customer_Order_Id__c;
        cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(mySObject);
    
        return null;
      }
    }
    ```

    For use cases related to the order save process customization, see [Retail Order Save Customization Use Cases](https://developer.salesforce.com/docs/industries/retail-api/guide/retail-order-apex-save-customization.md).

5.  From Setup, in the Quick Find box, enter `Custom Metadata Types`, and then expand **Custom Metadata Types**.

6.  Click **Manage Records** on the **CGCloud Process Customization** row.

7.  Click **New**, fill in these details, and then save your work.

    -   **Label**: `RE_Order_Save`
    -   **DeveloperName**: `RE_Order_Save`
    -   **Class**: `<Your Callable APEX Class>`
    -   **Method**: `save`
    -   **Enabled**: Select the checkbox

The Apex customization hook is enabled. When a retail order is saved, the `call` method modifies the saved order based on your custom logic.

