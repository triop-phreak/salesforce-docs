---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 128a5360db92ef29a527acc2a50cdc8b868dbfc56c2d88bf4c44d51c871954ce
title: Delete Data in a Custom Big Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/big-object-impl-guide/guides/big-object/big-object-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/big-object-impl-guide/guide/big-object-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 584ed3633e211590e66df620fcabd268dceb6576b3face239445fd147f5164bf
products:
  - Salesforce Platform
---

# Delete Data in a Custom Big Object

Use Apex or SOAP to delete data in a custom big object.

The Apex method `deleteImmediate()` deletes data in a custom big object. Declare an sObject that contains all the fields in the custom big object’s index. The sObject acts like a template. All rows that match the sObject’s fields and values are deleted. You can specify only fields that are part of the big object’s index. You must specify all fields in the index. You can’t include a partially specified index or non-indexed field, and wildcards aren’t supported.

If you’re deleting all records because of capacity optimization, insert one or two blank records after deletion and wait 24 hours for the new capacity to be recognized.

**important:** The batch limit for big objects using `deleteImmediate()` is 50,000 records at a time.

**note:** These examples assume that when you initially inserted big object values you used the Apex `String.trim()` method to remove leading and trailing white space in the index fields. See [Populate a Custom Big Object with Apex](https://developer.salesforce.com/docs/platform/big-object-impl-guide/guide/big-object-populate-apex.md).

In this example, `Account__c`, `Game_Platform__c`, and `Play_Date__c` are part of the custom big object’s index. When specifying specific values after the `WHERE` clause, fields must be listed in the order they appear in the index, without any gaps.

```apex
// Declare sObject using the index of the custom big object -->
List<Customer_Interaction__b> cBO = new List<Customer_Interaction__b>();
cBO.addAll([SELECT Account__c, Game_Platform__c, Play_Date__c FROM Customer_Interaction__b WHERE Account__c = '001d000000Ky3xIAB']);

Database.deleteImmediate(cBO);

```

To use the SOAP call `deleteByExample()`, declare an sObject that contains the fields and values to delete. The sObject acts like a template. All rows that match the sObject’s fields and values are deleted. You can specify only fields that are part of the big object’s index. All fields in the index must be specified. You can’t include a partially specified index or non-indexed field, and wildcards aren’t supported. This example deletes all rows in which `Account__c` is 001d000000Ky3xIAB, `Game_Platform__c` is iOS, and `Play_Date__c` is 2017-11-28T19:13:36.000z.

Java example code:

```java

public static void main(String[] args) {
  try{
       Customer_Interaction__b[] sObjectsToDelete = new Customer_Interaction__b[1];
       //Declare an sObject that has the values to delete
       Customer_Interaction__b customerBO = new Customer_Interaction__b();
       customerBO.setAccount__c (“001d000000Ky3xIAB”);
       customerBO.setGame_Platform__c (“iOS”);
       Calendar dt = new GregorianCalendar(2017, 11, 28, 19, 13, 36);
       customerBO.setPlay_Date__c(dt);
       sObjectsToDelete[0] = customerBO;
       DeleteByExampleResult[] result = connection.deleteByExample(sObjectsToDelete);
  }  catch (ConnectionException ce) {
	      ce.printStackTrace();  
  }
}

```

**note:** Repeating a successful `deleteByExample()` operation produces a success result, even if the rows were already deleted.

**See Also**  


-   [deleteByExample()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_deletebyexample.htm)

