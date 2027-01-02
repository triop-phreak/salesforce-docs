---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a0430e75f66cb9057642e6242c37a802d0dafce6842c2ec5a8f2c3e1e238739
title: Customize the TPM UI EARights
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tipm-ui-edit-access/tpm-ui-edit-access-apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-ui-edit-access-apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 261e2b9c28670e05d7f82d66223dc2e23ee254be6d1ead4e68e884ea9233dd4c
products:
  - Consumer Goods
---

# Customize the TPM UI EARights

Enable the global editability and visibility of a promotion or tactic by modifying its EARights.

1.  Log in to your Salesforce org, and go to Developer Console.

2.  Create a global Apex class that implements the `System.Callable` interface.

    **note:** Create two different Apex classes to modify the promotion and tactic EARights separately.

3.  Override the global `call` method that has these parameters.

    -   `action`: String. The behavior for the method to exhibit.
    -   `params`: Map\<String,Object\>. Arguments to be used by the specified action. The object is of type List\<`EARightsAccess`\>. Each `EARightsAccess` instance has properties that you can modify. For information on this class, see [EARightsAccess Class Reference](https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-editaccessrights-class.md).
    Here’s the Apex class structure for the promotion and tactic EARights customization.

    
    ```nolang
    global class <Your Callable Apex Class> implements System.Callable {
    
        global Object call(String action, Map<String, Object> args) {
            // Read Transaction Id
            String txId = (String) args.get('txId');
            // Get the Promotion Id
            Id promotionId = args.get('promotionId'); 
            // Get the Promotion EARigths
            List<cgcloud.EARightsAccess> promotionRights = (List<cgcloud.EARightsAccess>) args.get('EARights');
                    
            // Your custom logic goes here
        }
    }
    ```

    
    ```nolang
    global class <Your Callable Apex Class> implements System.Callable {
    
        global Object call(String action, Map<String, Object> args) {
            // Read Transaction Id
            String txId = (String) args.get('txId');
            // Get the Promotion Id
            Id promotionId = args.get('promotionId'); 
            // Get the Tactic EARigths
            List<cgcloud.EARightsAccess> tacticRights = (List<cgcloud.EARightsAccess>) args.get('EARights');
                    
            // Your custom logic goes here
        }
    }
    ```

4.  To modify the EARights associated with a promotion or tactic, edit the properties of the associated `EARightsAccess` instance in the respective Apex class. For a list of modifiable promotion and tactic EARights, see [Modifiable Promotion and Tactic EARights](https://developer.salesforce.com/docs/industries/retail-api/guide/promotion-tactic-editaccessrights.md).

    Here’s a sample Apex class that modifies the EARights of the promotion edit button associated with an existing promotion.

    
    ```nolang
    global class MyEditAccessRightsHook implements System.Callable {
    
        global Object call(String action, Map<String, Object> args) {
            // Read Transaction Id
            String txId = (String) args.get('txId');
            // Get the Promotion Id
            Id promotionId = args.get('promotionId'); 
            // Get the EARigths
            List<cgcloud.EARightsAccess> promotionRights = (List<cgcloud.EARightsAccess>) args.get('EARights');
                    
            // Get the Promotion Template name
            List<cgcloud__Promotion__c> promos = [
                SELECT cgcloud__Promotion_Template__r.Name
                FROM cgcloud__Promotion__c
                WHERE Id = :promotionId
                LIMIT 1
            ];
            
            // Check if its the target template
            Boolean isNoTactics = promos[0].cgcloud__Promotion_Template__r.Name == 'No Tactics';
            
            // Search the related EARightsAccess instance
            for (cgcloud.EARightsAccess acl : promotionRights) {
                if (acl.Name == 'PROMOTION_EDIT_BUTTON' && isNoTactics) {
                    acl.Visible = false;
                    acl.Editable = false;
                }
            }
            
        }
    }
    ```

5.  From Setup, in the Quick Find box, enter `Custom Metadata Types`, and then expand **Custom Metadata Types**.

6.  On the **CGCloud Process Customization** row, click **Manage Records**.

7.  Click **New**, complete these fields, and then save your work.

    For promotion EARights customization, fill these details.

    -   **Label**: `TPM_Promotion_EARightsAccess_Promotion`
    -   **DeveloperName**: `TPM_Promotion_EARightsAccess_Promotion`
    -   **Class**: `<Your Callable Apex Class for modifying the promotion EARights>`
    -   **Method**: `save`
    -   **Enabled**: Select the checkbox.
    For tactic EARights customization, fill these details.

    -   **Label**: `TPM_Promotion_EARightsAccess_Tactic`
    -   **DeveloperName**: `TPM_Promotion_EARightsAccess_Tactic`
    -   **Class**: `<Your Callable Apex Class for modifyng the tactic EARights>`
    -   **Method**: `save`
    -   **Enabled**: Select the checkbox.

The Apex customization hook is enabled. The `call` method modifies the EARights of an existing promotion, or tactic based on your custom logic.

