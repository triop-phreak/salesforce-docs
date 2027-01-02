---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84e894201aae153ccaec22a4b91c34a7deed770570ad3dd478b8aeaa5c0b24bc
title: Apex Save Process Customization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-customization/apex-save-customization.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-save-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6457f2647a461bbe3ba36459c9c52ca5ef7d8b195484a1084bf3b87b846b117b
products:
  - Consumer Goods
---

# Apex Save Process Customization

This section provides information on the different workflow process to customize the save process using APEX calls.

1.  Change a Managed Package SObject field value.

    
    ```nolang
    // Get the TPM_Promotion instance
    TPM_Promotion promotion = (TPM_Promotion) args.get('promotion');
    
    // Update the Promotion__c SObject field
    Promotion__c myPromo = (Promotion__c) promotion.getPromotion().getRecord();
    myPromo.Slogan_Language_1__c = 'My New Slogan';
    
    // Update the First Tactic__c Group Text
    Tactic__c myTactic = (Tactic__c) promotion.getTactics()[0].getRecord();
    myTactic.Group_Text__c = 'My New group text';
    ```

2.  Delete a Managed Package SObject record.

    
    ```nolang
    // Get the TPM_Promotion instance
    TPM_Promotion promotion = (TPM_Promotion) args.get('promotion');
    
    // Delete the first Tactic__c SObject
    TPM_Promotion.Record tacticRecordWrapper = promotion.getTactics()[0];
    if (!tacticRecordWrapper.isDeleted()) { // We can also check if the record is new with isNew()
        tacticRecordWrapper.setIsDeleted(true);
    }
    ```

3.  Add custom SObject to Promotion Save.

    You can add additional SObjects to be saved during the promotion SObjects database commit.

    
    ```nolang
    // Get the TPM_Promotion instance
    TPM_Promotion promotion = (TPM_Promotion) args.get('Promotion');
    
    // Append a new SObject to be saved
    MyCustomSObject__c mySObject = new MyCustomSObject__c();
    TPM_Promotion.Record myRecordWrapper = promotion.append(mySObject);
    ```

    The TPM_Promotion class ensures all promotion related SObjects are committed on an `all or none` fashion while encapsulating all operations in a transaction. Since the hook will be called from multiple places in multiple TPM processes, the best practice is to use the provided methods for handling custom records and relationships to ensure no incomplete or invalid data is committed. The SObject write order for your custom sobject records are determined by the order of the `append` calls.

4.  Add custom SObject to Save with Relationship.

    
    ```nolang
    // Get the TPM_Promotion instance
    TPM_Promotion promotion = (TPM_Promotion) args.get('Promotion');
    
    // Append a new SObject to be saved
    MyCustomSObject__c mySObject = new MyCustomSObject__c();
    TPM_Promotion.Record myRecordWrapper = promotion.append(mySObject);
    
    // Add relationship to the Promotion__c record
    promotion.addRelationship(
        myRecordWrapper,
        MyCustomSObject__c.Promotion__c,
        promotion.getPromotion()
    );
    
    // Append an additional Child SObject
    MyChildSObject__c myChildSObject = new MyChildSObject__c();
    TPM_Promotion.Record myChildRecordWrapper = promotion.append(myChildSObject);
    
    // Relate the child object to our custom object
    promotion.addRelationship(
        myChildRecordWrapper,
        MyChildSObject__c.MyCustomSObject__c,
        myRecordWrapper
    );
    ```

5.  Save Custom Data in TPM UI.

    Save the custom data that was sent for save along with the Promotion data.In your callable class, you can access the custom state that was set as part of the promotion state.

    **note:** This state is serialized. Deserialize it before being able to access the data.

    
    ```nolang
    // Get the TPM_Promotion instance
    TPM_Promotion promotion = (TPM_Promotion) args.get('promotion');
    
    // Get the custom data serialized data
    String payloadString = (String) args.get('customState');
    
    // Deserialize it to be able to access the data
    MyCustomStructure payload = (MyCustomStructure) JSON.deserialize(payloadString, MyCustomStructure.class);
    
    // Add the retrieved records to be saved on the promotion transaction
    if (payload.myRecords != null) {
        for (MyRecord__c mr: payload.myRecords) {
            // Add the sobject record to the list of objects to insert or update
            TPM_Promotion.Record = wrapper = promotion.append(mr);
            // Relate it to the promotion (if needed)
            promotion.addRelationship(
                wrapper,
                MyRecord__c.Promotion__c,
                promotion.getPromotion()
            );
        }
    }
    
    
    ```


