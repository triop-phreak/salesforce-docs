---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94bdd471e8dbbecacb87d61ee143dfd00da32dafa4b68c391a47c60ddbf8ed7e
title: Use Apex to Configure Record Creation in Batches for High-Volume Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_high_volume_record_creation_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e818caa56b56ad20b6a7391f7c5b6908d42b783bb425441567deda97301ffd5
description: Experience Cloud site users can create more cases, leads, and custom objects per second when they’re collected into batches and processed asynchronously rather than one at a time. Batch processing improves performance and keeps your site moving during heavy traffic spikes. You can invoke batch record creation using the Apex method added for this purpose.
products:
  - Experiences
release: "264"
---
# Use Apex to Configure Record Creation in Batches for High-Volume Sites

Experience Cloud site users can create more cases, leads, and custom objects per second when they’re collected into batches and processed asynchronously rather than one at a time. Batch processing improves performance and keeps your site moving during heavy traffic spikes. You can invoke batch record creation using the Apex method added for this purpose.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77464e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">To configure record and case creation in batches:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">Use Micro-Batching to Create Records</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">To set the Created By field of a record created to the original user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">Set Audit Fields upon Record Creation</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">To publish an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">To edit Apex classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77464e70 ">
              <ul>
                <li>Author Apex </li>

                <li>AND </li>

                <li>Customize Application</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The following applies to authenticated users who create records in batches using micro-batching:

- The **Use Micro-Batching to Create Records** profile permission is required.
- They own all records that they create via micro-batching.
- Field-level security and record type access are bypassed when creating the records. They apply after the record is created.
- Records created via micro-batching use the default record type for the org when created via micro-batching.
- When creating a child record, only Read access on the parent record is required.

The Apex Network.createRecordAsync method has three parameters:

- The first parameter `processType` must be set to 'GENERIC'.
- The second parameter `sObject` can’t be empty or null. It must contain a valid value representing a supported object. Client-side validations are performed through the end-user experience before the submission of the record for creation using micro-batching.
- The third parameter is an array of file attachment links. The file attachments must be created ahead of time. This parameter is optional, and available to authenticated users only

Salesforce uses the Automated Process user to create records in batches on behalf of the original users. Site administrators with the **Set Audit Fields upon Record Creation**permission can set the Created By field of the record created to the original user. Otherwise, the Created By field is set to Automated Process user.

When guest users create records via micro-batching, the Created By field is set to Guest User, however, guest users don’t own the created records.

1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
2. Use this function for the Apex controller that manages the batch record creation of the object that you want to create.
    
    To create cases in batches:
    
    ```
    Case mycase = new Case( Subject = 'sample case', Description = 'case description');
    ```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

```

        String uuid = Network.createRecordAsync('GENERIC', mycase, [enter ContentDocumentIDs separated by commas])
      
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The return value uuid represents the temporary id of the record submitted for batch processing. If record creation fails, uuid can be used to identify [errors associated with the submission](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_submission_errors.htm&release=264.0.0&type=5 "Request forms on standard components and pages automatically check for errors and prompt users to fix the errors before submitting. If you invoked micro-batching for record creation using the Apex method, resolve all form errors before submission. Errors not discovered before submissions are sent to the site admin via email. You can also access errors that occur during record processing using Connect API.").

To verify that micro-batching is working as expected via Apex, test the createRecordAsync method in the Apex class by adding the test class definition. For example:

This is the apex class

```java
public class  MicrobatchCreateRecord  {
      public string microbatchCreateCase(String subject) {
          Case c = new Case();
          c.subject = subject;
          String uuid = Network.createRecordAsync('GENERIC', c);
          return uuid;
      }
}
```

This is the apex test class:

```java
@IsTest
public class MicrobatchCreateRecord_Test {
    @IsTest
    public static void testMicrobatchCreateCase() {
         string newCaseSubject = 'ApexTestCase1';
          MicrobatchCreateRecord controller = new MicrobatchCreateRecord();
   
          Test.startTest();
   
          string uuid = controller.microbatchCreateCase(newCaseSubject);
          Assert.isNotNull(uuid);
   
          Test.getEventBus().deliver();
          Test.stopTest();
   
          // Assert that the Case was created and has the expected subject
          List<Case> testCases = [Select Id, Subject from Case];
          Assert.areEqual(1, testCases.size());
          Assert.areEqual(newCaseSubject, testCases[0].subject);
    }
}
```

#### See Also

- [Use Experience Builder to Configure Micro-Batching for High-Volume Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_builder.htm&release=264.0.0&type=5 "Use the Create Record Form, Contact Support Form, or Lead Form (LWC) components to create cases, leads, and custom objects more efficiently. When records are collected into batches and processed asynchronously, your site can process more records at a time. Batch processing improves performance and keeps your site moving during traffic spikes.")
- [High-Volume Self-Registration and Record Creation](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_microbatching.htm&release=264.0.0&type=5 "High-volume sites often involve heavier than usual registration traffic and record creation. You can process more self-registrations and record creations per second when you process them in small batches, called micro-batches, instead of one at a time. After they’re submitted, the requests are collected into batches, and the batches are processed asynchronously. Processing transactions using micro-batching improves performance and keeps your site moving during heavy traffic spikes.")