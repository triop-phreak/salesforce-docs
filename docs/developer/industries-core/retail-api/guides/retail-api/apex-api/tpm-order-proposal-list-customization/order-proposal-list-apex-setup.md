---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 473c73d8aeabb897339efad16dd8148928ed28a7f47375bc1004afd279c448d6
title: Customize the Retail Order Proposal List Creation Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-order-proposal-list-customization/order-proposal-list-apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/order-proposal-list-apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27ff3ebd50e754709ae3fdfb3fbff4a67a99227874d4533dff4141a95504a080
products:
  - Consumer Goods
---

# Customize the Retail Order Proposal List Creation Process

To customize the order proposal list creation process, create a callable Apex class as a customization hook.

1.  Log in to your Salesforce org, and go to Developer Console.

2.  Create a global Apex class that implements the `System.Callable` interface.

3.  Override the global `call` method that has these parameters.

    -   `action`: String. The behavior for the method to exhibit.
    -   `params`: Map\<String,Object\>. Arguments to be used by the specified action.
    Here’s the Apex class structure.

    
    ```nolang
    global class <Your Callable APEX Class> implements System.Callable {
      global Object call(String action, Map<String, Object> params) {
        // Retrieve the list of proposed products from the parameters
        List<Product2> products = (List<Product2>) params.get('products');
        
        // Retrieve the account ID and order ID from the parameters
        Id accountId = (Id) params.get('accountId');
        Id orderId = (Id) params.get('orderId');
        
        // Initialize a list to store product IDs
        List<Id> productIdList = new List<Id>();
     
        // Custom code to add or remove products
        // Add or remove product IDs to/from productIdList as needed
     
        // Return the productIdList in JSON string format
        return JSON.serialize(productIdList);
      }
    }
    ```

4.  Modify the list of products displayed on the order proposal list UI based on your custom logic.

    Here’s a sample Apex code that adds additional product IDs from a custom object, `Proposed_Products__c`, and the IDs that belong to the beverages product category to the list of proposed products.

    
    ```nolang
    global class OrderProposalListCustomization implements System.Callable {
      public class CustomizationException extends Exception {
      }
     
      public Object call(String m, Map<String, Object> params) {
        List<Product2> products = (List<Product2>) params.get('products');
        Id accountId = (Id) params.get('accountId');
        Id orderId = (Id) params.get('orderId');
        List<Id> productIdList = new List<Id>();
        Integer productListSize = 4;
     
        // Get the account name
        List<Account> accountList = [
          SELECT Id, Name
          FROM Account
          WHERE Id = :accountId
          LIMIT 1
        ];
     
        if (!accountList.isEmpty()) {
          Account account = accountList[0];
     
          // If the account name contains 'NTO', display a higher number of products.
          if (account.Name.contains('NTO')) {
            productListSize = 12;
          }
        }
     
        for (Integer i = 0; i < productListSize; i++) {
          productIdList.add(products.get(i).Id);
        }
     
        return JSON.serialize(productIdList);
      }
    }
    ```

5.  From Setup, in the Quick Find box, enter `Custom Metadata Types`, and then expand **Custom Metadata Types**.

6.  Click **Manage Records** on the **CGCloud Process Customization** row.

7.  Click **New**, fill in these details, and then save your work.

    -   **Label**: `RE_Order_Proposal_List`
    -   **DeveloperName**: `RE_Order_Proposal_List`
    -   **Class**: `<Your Callable APEX Class>`
    -   **Method**: `proposalList`
    -   **Enabled**: Select the checkbox
    **note:** Before invoking the customization hook, ensure that the Consider Listing setting in Order Template is set to Yes.


Your Apex customization hook is enabled. When an order proposal list is created, the `call` method modifies the proposed product list based on your custom logic.

