---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0c6bbcfe55cd927ed53fbf22ff07bbd143ca57aa09fa37ebe51ed8232deb85
title: Embed Flexcard in a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_embed_flexcard_inside_another_flexcard_29030.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard_29030.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0517395604005c0fca5655f7fb56eaf382c84857b8388a2c611fddc5eeb81f38
description: Share data between Flexcards by embedding a Flexcard as a child in another Flexcard. The child Flexcard can have its data source, or the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its record ID to use as the child's context ID.
products:
  - Omnistudio
release: "264"
---
# Embed Flexcard in a Flexcard

Share data between Flexcards by embedding a Flexcard as a child in another Flexcard. The child Flexcard can have its data source, or the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its record ID to use as the child's context ID.

1. From the App Launcher, find and select **Flexcards**.
2. Expand a Flexcard and select a version.
3. If needed, deactivate the Flexcard for editing the Flexcard.
4. Drag the **Flexcard** element from the element panel to the canvas.
    
    If you turned on Omniscript support on your Flexcard in Setup, only select child Flexcards that also have that setting turned on.
5. If your Flexcard is a child Flexcard with hierarchical data, and to add it to itself repeatedly, select **Is Recursive**.
    
    When you apply conditions to a recursive child Flexcard, Omnistudio applies them to all recursively repeating records. If one record condition returns false, nested records don't show.
    
    In preview or at run time, the child Flexcard passes the same child data field (also called a data node) available in each level of the JSON code, until that data field no longer exists or is empty. As a result, the Flexcard displays the children and grandchildren of the parent objects.
6. To pass an object from the parent Flexcard’s data source instead of using the child Flexcard’s data source, select a data node:
    
    - **{records}**: Pass all data.
    - **{records\[#\]}**: Pass the data of a specified record. For example, `{records[0]}` is the first record, `{records[1]}` is the second record, and so on.
    - **{record}**: Pass the current record's data, such as when you deselect **Repeat Records** in the setup options.
    - **{record.FieldName}**: Pass a record object, for example use `{record.Product}` for an object or array with additional data.
    - **{record.attributes}**: Send all attributes for the current record.
    - For a recursive Flexcard, pass objects within a specific dataset from the child Flexcard to itself by entering the repeating child node.
    
    If the child card depends on the parent data, any change to the data in the parent Flexcard re-renders the child Flexcard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Make sure that the fields to populate on the child Flexcard are available on the parent Flexcard's data source. For example, if your child Flexcard shows data from the Status and Priority fields from the Case object, your parent data source must have the same fields.
7. To pass specific attributes, enter the attribute name and value, for example `AccountId` and `{Id}`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    The Value field supports concatenated strings, including a combination of plain text and supported merge fields. For example, to pass a breadcrumbs path, enter `{Parent.parentPath}>{Parent.type}>{Name}`.
8. On the child Flexcard, under Data Source in Setup, reference the attribute by using a merge field or plain text, for example `{Parent.AccountId}` in a SOQL query.

## Pass Data From a Child Flexcard to a Parent Flexcard

After you embed a Flexcard in another Flexcard, pass data from the child Flexcard to its parent by using input parameters from a custom event action on the child. Then, set up an event listener to update the parent Flexcard’s data field in response to the event on the child Flexcard.

1. Open the child Flexcard.
2. Drag the **Action** element from the element panel to the canvas.
3. From the properties panel, expand the **Action** section.
4. Select the **Event** action type and the **Custom** event type.
5. Enter an event name such as `updatecity`.
6. Pass contextual data:
    1. Add an input parameter.
    2. In **Key**, enter a name to call from the parent such as `cityname`.
    3. In Value, enter the value to pass as plain text such as `New York`, or as a merge field from the child's data source, such as `{City}`.
7. Activate the child Flexcard.
8. Open the parent Flexcard.
9. From Setup, add an event listener.
    1. Enter the same event name as for the custom event on the child Flexcard, such as `updatecity`.
    2. Expand the `Action` section.
    3. Select the `Card` action type and the **Set Values** type.
    4. In Key, enter the data field to update.
    5. In Value, enter the name of the input parameter passed from the child Flexcard, by using the `action.param` context variable. For example, if the key from the input parameter is `cityname`, enter `{action.cityname}`.
    6. Save your changes.

In preview, click the action on the child Flexcard to update a data field on the parent.

## Display Account and Case Information

You want to display account information on a parent Flexcard and case information on the child Flexcard using a data table.

1. In your child Flexcard, deselect Repeat Records in the Setup options so that the Flexcard shows one table.
2. Add a data table to the child Flexcard and configure the data source to get the case information.
3. Activate the child Flexcard.
4. On the parent Flexcard, configure the data source to get the account information and the information from all cases related to the account:
    
    `[     { 	"PrimaryContactEmail": "sean@edge.com", 	"Revenue": 139000000, 	"Website": "http://edgecomm.com", 	"Phone": "(512) 757-6000", 	"Name": "Edge Communications", 	"Id": "0013g00000AeI9fAAF", 	"Cases": [ 	    { 		"Type": "Mechanical", 		"CaseId": "5003g000007WQHRAA4", 		"Created": "2020-11-23T20:51:20.000Z", 		"Priority": "High", 		"Status": "Escalated", 		"Subject": "The watchamacallit is too high" 	    }, 	    { 		"Type": "Structural", 		"CaseId": "5003g000007WQHQAA4", 		"Created": "2020-11-23T20:50:32.000Z", 		"Priority": "Medium", 		"Status": "New", 		"Subject": "The doodat wasn't properly set up", 		"CaseId": "5003g000007WQHQAA4" 	    } 	]     } ]`
5. Add the child Flexcard to the parent Flexcard.
6. In Data Node, enter `{records[0].Cases}`.

Omnistudio ignores the child data source and populates the child Flexcard data table with the parent Flexcard’s data.

## Pass Contact ID to Child Flexcard as a Context ID

A parent Flexcard displays account information and its child Flexcard displays the account's primary contact information.

1. To get the data source on the child Flexcard, enter this SQL query:
    
    `Select Id,Name,Email,Phone,MailingStreet,MailingCity,MailingState,MailingPostalCode,MailingCountry  from Contact where Id = '{Parent.contactId}'`
2. Activate the child Flexcard.
3. On the parent Flexcard, configure the data source to get account information including the primary contact ID.
4. Pass the primary contact ID to the child Flexcard by entering contactId as the attribute and `{namespace__PrimaryContactId__c}` as the value.

## Data Node for Recursive Flexcard

A recursive Flexcard has hierarchical JSON data with a Products data field that lists products within a product:

`[    {       "Id": "5123",       "Name": "Exit Communications",       "Account Number": "QHT123456789",        "Phone": "415-987-6543",        "Website": "http://www.exitcomm.org",        "Contact": "Melrose Oduke",        "Contact Phone": "415-333-1234",        "Products": [          {             "Id": "1",             "Name": "Product1",             "Products": [                {                   "Id": "1_1",                   "Name": "Product1_1"                },                {                   "Id": "1_2",                   "Name": "Product1_2",                   "Products": [                      {                         "Id": "2",                         "Name": "Product2",                         "Products": [                            {                               "Id": "2_1",                               "Name": "Product2_1"                            },                            {                               "Id": "2_1_2",                               "Name": "Product2_1_2"                            }                         ]                      }                   ]                }             ]          }       ]    } ]`

To display the products, their subproducts, and their sub-subproducts:

1. Embed the child Flexcard once inside itself so that it passes the products data field to itself.
2. In Data Node, enter `{record.Products}`.