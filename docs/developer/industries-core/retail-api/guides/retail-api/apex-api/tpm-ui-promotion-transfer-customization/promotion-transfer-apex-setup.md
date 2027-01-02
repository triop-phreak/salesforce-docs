---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e952e40c3801579bc09fe1014149b491fd30ee81fb68ef2052a61270af9556e
title: Customize the Promotion Transfer Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-promotion-transfer-customization/promotion-transfer-apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/promotion-transfer-apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ac0ac6973ffa37b16aaa9b14a022b8dad1feb664176444cbbbb230780f4bed8
products:
  - Consumer Goods
---

# Customize the Promotion Transfer Process

To modify the promotion details being transferred, create a callable Apex class as a customization hook.

1.  Log in to your Salesforce org, and go to Developer Console.

2.  Create a global Apex class that implements the `System.Callable` interface.

3.  Override the global `call` method that has these parameters.

    -   `action`: String. The behavior for the method to exhibit.
    -   `params`: Map\<String,Object\>. Arguments to be used by the specified action. The object is of type List\<`RE_PromotionTransfer`\>. The `RE_PromotionTransfer` class exposes methods to access the promotion. For a list of all the exposed methods, see [RE_PromotionTransfer Class Reference](https://developer.salesforce.com/docs/industries/retail-api/re-promotion-transfer-class.md).
    Here’s the Apex class structure.

    
    ```nolang
    global class <Your Callable APEX Class> implements System.Callable {
    
        global Object call(String action, Map<String, Object> params) {
            // Get the RE_PromotionTransfer instances from the arguments
            List<cgcloud.RE_PromotionTransfer> promotionTransferWrapper = (List<cgcloud.RE_PromotionTransfer>) params.get('promotionTransfer');
            // Your custom logic goes here
            return promotionTransferWrapper;
        }
    }
    
    ```

4.  To modify the promotion fields, use the methods exposed by the `RE_PromotionTransfer` class.

    Add your customizations in the Apex class to:

    -   Create promotion records.
    -   Modify and delete existing promotion records.
    Here’s a sample Apex class that adds a new promotion sObject record during the promotion save process.

    
    ```nolang
    global class PromotionTransferSaveCust implements System.Callable {
        global Object call(String action, Map < String, Object > params) {
            // Get the List of RE_PromotionTransfer instances
            List < cgcloud.RE_PromotionTransfer > promotionTransferWrapperList = (List < cgcloud.RE_PromotionTransfer > ) params.get('promotionTransfer');
            //Get the first Promotion Record from the wrapper
            cgcloud__Promotion__c record = (cgcloud__Promotion__c) promotionTransferWrapper[0].getPromotion().getRecord();
    
            List < cgcloud__Promotion__c > promotionList = new List < cgcloud__Promotion__c > ();
    
            for (Integer count = 0; count < 1; count++) {
                cgcloud__Promotion__c newPromotion = new cgcloud__Promotion__c();
                newPromotion.cgcloud__Slogan_Language_1__c = record.cgcloud__Slogan_Language_1__c + count;
                promotionList.add(newPromotion);
                newPromotion.cgcloud__Promotion_Template__c = 'a2X8D0000003NHQUA2'; //Update the new promotion with the target Promotion Template
                newPromotion.cgcloud__Date_From__c = Date.newInstance(2023, 9, 9);
                newPromotion.cgcloud__Date_Thru__c = Date.newInstance(2023, 9, 12);
                newPromotion.RecordTypeId = '0128D000002MRKEQA4'; //Update the new promotion with the correct Record Type ID
                promotionTransferWrapper.add(new cgcloud.RE_PromotionTransfer(newPromotion));
            }
            return promotionTransferWrapper;
        }
    }
    ```

    For use cases related to the promotion and tactic transfer process customization, see [Promotion and Tactic Transfer Customization Use Cases](https://developer.salesforce.com/docs/industries/retail-api/guide/tactic-transfer-apex-save-customization.md).

5.  From Setup, in the Quick Find box, enter `Custom Metadata Types`, and then expand **Custom Metadata Types**.

6.  On the **CGCloud Process Customization** row, click **Manage Records**.

7.  Click **New**, fill in these details, and then save your work.

    -   **Label**: `RE_Promotion_Transfer_Save`
    -   **DeveloperName**: `RE_Promotion_Transfer_Save`
    -   **Class**: `<Your Callable APEX Class>`
    -   **Method**: `save`
    -   **Enabled**: Select the checkbox.

The Apex customization hook is enabled. When a planned promotion is saved in TPM, the `call` method modifies the existing promotion. Or it adds a promotion record based on your custom logic before transferring it to RE, where the promotion becomes sellable.

**note:** The transfer of custom attributes is supported only for advanced promotion, tactic, and tactic product objects.

