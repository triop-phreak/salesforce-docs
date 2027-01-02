---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1f596312c29441e02e8c354fb34a69bbf965beaf70d947b079fdc3043509e1a
title: Customize the Tactic Transfer Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-promotion-transfer-customization/tactic-transfer-apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tactic-transfer-apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba1e8eba254c31442fcda6a72ef37e7daa998b1835386e3165ca4761fb13b73e
products:
  - Consumer Goods
---

# Customize the Tactic Transfer Process

To modify the tactic details related to the promotion being transferred, create a callable Apex class as a customization hook.

1.  Log in to your Salesforce org, and go to Developer Console.

2.  Create a global Apex class that implements the `System.Callable` interface.

3.  Override the global `call` method that has these parameters.

    -   `action`: String. The behavior for the method to exhibit..
    -   `params`: Map\<String,Object\>. Arguments to be used by the specified action. The object is of type List\<`RE_TacticTransfer`\>. The `RE_TacticTransfer` class exposes methods to access the promotion and its tactic or tactic products. For a list of all the exposed methods, see [RE_TacticTransfer Class Reference](https://developer.salesforce.com/docs/industries/retail-api/re-tactic-transfer-class.md).
    Here’s the Apex class structure.

    
    ```nolang
    global class < Your Callable APEX Class > implements System.Callable {
    
        global Object call(String action, Map < String, Object > params) {
            // Get the RE_TacticTransfer instances from the arguments
            List < cgcloud.RE_TacticTransfer > tacticTransferWrapper = (List < cgcloud.RE_TacticTransfer > ) params.get('tacticTransfer');
            // Your custom logic goes here
            return tacticTransferWrapper;
        }
    }
    ```

4.  To modify the tactic or tactic product fields, use the methods exposed by the `RE_TacticTransfer` class.

    Add your customizations in the Apex class to:

    -   Create additional tactic records.
    -   Modify and delete existing tactic records.
    Here’s a sample Apex class that adds additional tactic sObject records to a planned promotion that’s saved.

    
    ```nolang
    global class TacticTransferSaveCust implements System.Callable {
    
        global Object call(String action, Map < String, Object > params) {
            // Get the RE_TacticTransfer instances from the arguments
            List < cgcloud.RE_TacticTransfer > tacticTransferWrapper = (List < cgcloud.RE_TacticTransfer > ) params.get('tacticTransfer');
            for (Integer count = 0; count < 2; count++) {
                cgcloud__Tactic__c newTactic = new cgcloud__Tactic__c();
                newTactic.cgcloud__Tactic_Template__c = 'a3A8D000000RFbnUAG';
                newTactic.cgcloud__Date_From__c = Date.newInstance(2023, 9, 9);
                newTactic.cgcloud__Date_Thru__c = Date.newInstance(2023, 9, 12);
                newTactic.RecordTypeId = '0128D000002MRKIQA4';
                newTactic.cgcloud__Promotion__c = 'a2Y8D000000g4kZUAQ';
                tacticTransferWrapper.add(new cgcloud.RE_TacticTransfer(newTactic));
            }
            return tacticTransferWrapper;
        }
    }
    ```

    For use cases related to the promotion and tactic transfer process customization, see [Promotion and Tactic Transfer Customization Use Cases](https://developer.salesforce.com/docs/industries/retail-api/guide/tactic-transfer-apex-save-customization.md).

5.  From Setup, in the Quick Find box, enter `Custom Metadata Types`, and then expand **Custom Metadata Types**.

6.  On the **CGCloud Process Customization** row, click **Manage Records**.

7.  Click **New**, fill the following details, and then save your work.

    -   **Label**: `RE_Tactic_Transfer_Save`
    -   **DeveloperName**: `RE_Tactic_Transfer_Save`
    -   **Class**: `<Your Callable APEX Class>`
    -   **Method**: `save`
    -   **Enabled**: Select the checkbox.

The Apex customization hook is enabled. When a planned promotion is saved in TPM, the `call` method modifies the tactic or tactic product details related to the promotion based on your custom logic before transferring it to RE.

