---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff75087f9f00cd028aa158489c315c9ac3d4d36b54238470b138783a36e3856c
title: Configure Transfer Credit Data and Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_transfer_credit_data_and_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_transfer_credit_data_and_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c11515f27670b6c5dfe9ffa0593f09030370588f649f66250da0378243895a
description: Define transcript document types, picklist values, and record types for learning achievements, source accounts, and transfer credit cases.
products:
  - Education
release: "264"
---
# Configure Transfer Credit Data and Record Types

Define transcript document types, picklist values, and record types for learning achievements, source accounts, and transfer credit cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22216e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22216e75 ">To set up your org for transfer credits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22216e75 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

1. Set up document types and picklists for document type.
    1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
    2. Click **New Document Type**.
    3. Enter Official Transcript as the label and enter a name.
    4. Select whether the document type is active.
    5. Save your changes.
    6. Similarly, add Unofficial Transcript, Unofficial Score Report, Unofficial Military Experience Document, Unofficial Work Verification Letter, and Unofficial Prior Learning Document.
2. Configure picklist values for these object fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d22216e183">Object</th>
                <th class="slds-cell-wrap" scope="col" id="d22216e186">Fields</th>
                <th class="slds-cell-wrap" scope="col" id="d22216e189">Picklist API Values</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Object" headers="d22216e183">Course Credit Transfer Application</td>
                <td class="slds-cell-wrap" data-label="Fields" headers="d22216e186">Status</td>
                <td class="slds-cell-wrap" data-label="Picklist API Values" headers="d22216e189">
                  <ul>
                    <li>Processing</li>

                    <li>InReview</li>

                    <li>OnHold</li>

                    <li>FacultyReview</li>

                    <li>Approved</li>

                    <li>ConditionallyApproved</li>

                    <li>Denied</li>

                    <li>Canceled</li>

                    <li>Withdrawn</li>

                    <li>Posted</li>

                  </ul>

                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Object" headers="d22216e183">Document Checklist Item</td>
                <td class="slds-cell-wrap" data-label="Fields" headers="d22216e186">Reject Reason Type</td>
                <td class="slds-cell-wrap" data-label="Picklist API Values" headers="d22216e189">Others</td>
              </tr>
            </tbody></table>
    
    1. From the object management settings for the object, go to **Fields & Relationships**.
    2. Select the field.
    3. Add the picklist values.
    4. Save your changes.
3. Create these record types for the Learning Achievement object. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&language=en_US).
    
    | Record Type Label | Record Type Name |
    | --- | --- |
    | Learning Course | Learning\_Course |
    | Learning Program | Learning\_Program |
    | Achievement Group | Achievement\_Group |
    | Achievement Group All | Achievement\_Group\_All |
4. Map the record types to the Achievement Group and Achievement Group All learning achievement types in Set Up Learning Achievement Configuration. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&language=en_US).
    
    | Record Type Label | Record Type Name | Learning Achievement Type | Learning Achievement Record Type |
    | --- | --- | --- | --- |
    | Learning Course | Learning\_Course | Learning Course | Learning\_Course |
    | Learning Program | Learning\_Program | Learning Program | Learning\_Program |
    | Achievement Group | Achievement\_Group | Achievement Group | Achievement\_Group |
    | Achievement Group All | Achievement\_Group\_All | Achievement Group All | Achievement\_Group\_All |
5. Create the Business, College, Secondary School, Exam, and Military record types on the Account object. Make these account record types available to all internal and external profiles. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US).
    
    These record types identify the sources of the applicant's prior learning.
6. If you have a sharing rule for the Account object, update it to make these account record types available to external users. If you don’t have a sharing rule, [create account sharing rules](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_account_sharing_rules.htm&release=264.0.0&type=5 "After you create the Secondary School and College record types for the Account object, create a sharing rule that grants portal users Read Only access to the records.").
    1. From Setup, find and select **Sharing Settings**.
    2. Scroll and find Account Sharing Rules, and then click **Edit** next to the sharing rule that you have defined.
    3. To update the Criteria section, select **Business**, **College**, **Secondary School**, and **Military** as the value.
    4. Save your changes.
7. Create a Transfer Credit Request record type on the Case object. Make this case record type available to all internal and external profiles. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US).
    
    This record type is used to create cases for transfer credit requests.

SEE ALSO

- [Create Supporting Records for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_supporting_records_for_applications.htm&release=264.0.0&type=5 "Create the required records for the application process in Education Cloud.")
- [Set Up a Document Type](https://help.salesforce.com/s/articleView?id=ind.admin_document_automation_doc_types.htm&language=en_US)
- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US)