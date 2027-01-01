---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49231689f7f956710283e7b05dfff6ca438a8f9161e3d64ac3b7a23238b5b498
title: Unsupported Salesforce Objects and Fields in CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_salesforce_extract_transformation_unsupported_objects_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation_unsupported_objects_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 656f356dee38756f1e793897e858bd99a452406cea74335284187cddf11c848e
description: The sfdcDigest transformation and data sync can’t extract data from all Salesforce objects and fields. Before configuring extraction and sync, review the unsupported objects and fields.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Unsupported Salesforce Objects and Fields in CRM Analytics

The sfdcDigest transformation and data sync can’t extract data from all Salesforce objects and fields. Before configuring extraction and sync, review the unsupported objects and fields.

For information about all Salesforce objects and fields, see the [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-concepts.html).

## Unsupported Objects

To extract fields, the object must be visible to the Integration User. If you can’t manage a field’s visibility in Setup, you can’t grant the Integration User access to it.

If an object requires query clauses that aren’t used in this example, it probably isn’t supported.

```
SELECT fields
      FROM object
      WHERE Id > '0xx00000000xxxx'
      AND Id <= '0xx00000000yyyy'
      ORDER BY Id
      ASC LIMIT 1
      OFFSET 249999;
     
```

`SELECT` and `FROM` define the fields and object to sync. The rest of the query controls batching. Bulk API processes batches of 10,000 records. The batch is determined by `WHERE` filtering and `ORDER` sorting of the record IDs. Clauses that limit the ability to use this query structure, such as constraints on `ORDER` or `WHERE`, prevent CRM Analytics from querying the object for data sync or dataflows. For more information, see the [SELECT clause help page](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-select.html).

The sfdcDigest transformation can’t extract data from external objects created in Salesforce. External objects are similar to custom objects, except that they map to data located outside Salesforce.

If you include an unsupported or inaccessible object in the sfdcDigest transformation, the dataflow fails at run time with an error message.

## Unsupported Fields

The sfdcDigest transformation can’t extract data from these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159623e92">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159623e95">Unsupported Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Account</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">CleanStatus</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">ActionPlanItem</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">ItemId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">AuthSession</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>LoginGeoId</li>

                <li>LoginHistoryId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Contact</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>CanAllowPortalSelfReg</li>

                <li>CleanStatus</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">ContentDocument</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">ParentId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">CustomPerson__p</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">Title</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">DocumentAttachmentMap</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">ParentId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">EmailMessage</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>ActivityId</li>

                <li>EmailTemplateId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">EmailRoutingAddress</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">EmailServicesAddressId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">EnvironmentHubMember</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">EnvironmentHubId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Event</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">Attendees</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">ExternalEventMapping</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">EventId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">InstalledMobileApp</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">ConnectedApplicationId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Lead</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">CleanStatus</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Network</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>CaseCommentEmailTemplateId</li>

                <li>ChangePasswordEmailTemplateId</li>

                <li>ForgotPasswordEmailTemplateId</li>

                <li>WelcomeEmailTemplateId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Organization</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>SelfServiceEmailUserOnCaseCreationTemplateId</li>

                <li>SelfServiceNewCommentTemplateId</li>

                <li>SelfServiceNewPassTemplateId</li>

                <li>SelfServiceNewUserTemplateId</li>

                <li>WebToCaseAssignedEmailTemplateId</li>

                <li>WebToCaseCreatedEmailTemplateId</li>

                <li>WebToCaseEmailTemplateId</li>

                <li>WebToLeadEmailTemplateId</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">PermissionSet</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>PermissionsEditEvent</li>

                <li>PermissionsEditTask</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">PermissionSetLicense</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>MaximumPermissionsEditEvent</li>

                <li>MaximumPermissionsEditTask</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">Profile</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>PermissionsEditEvent</li>

                <li>PermissionsEditTask</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">ThirdPartyAccountLink</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">SsoProviderId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">User</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">
              <ul>
                <li>LastPasswordChangeDate</li>

                <li>ProfilePhotoId</li>

                <li>UserPreferencesEnableVoicePilot</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">WorkBadge</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">RewardId</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e92 ">WorkBadgeDefinition</td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159623e95 ">RewardFundId</td>

          </tr>
        </tbody>
      </table>

If you include an unsupported field in the sfdcDigest transformation, the dataflow fails at runtime with an error message.

In addition, Salesforce recommends that you don’t extract data from the MayEdit field of the Account object. Extracting data from this field significantly decreases performance and can cause the dataflow to fail.

## Unsupported Field Types

The sfdcDigest transformation can’t extract data from fields with these field types.

- base64
- composite (like address and location)
- data category group reference
- encrypted string

If you include a field with an unsupported field type in the sfdcDigest transformation, the dataflow ignores the field.

#### See Also

- [sfdcDigest Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation.htm&release=264.0.0&type=5 "phThe sfdcDigest transformation generates a dataset based on data that it extracts from a Salesforce object. You specify the Salesforce object and fields from which to extract data. You can choose to exclude particular fields that contain sensitive information or that aren’t relevant for analysis.")