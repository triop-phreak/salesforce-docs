---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b386bcbcf2c3666668228f8d3b7234bf76e6bde2e18e90213de35a19e93930f9
title: Filter Records on an Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/filters_conditions_data_management_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.filters_conditions_data_management_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5cc20d75f2fb34bc5205354bbf9048988bec04ed5db907a72c57b788aa9887a
description: Specify records to process with your Data Management Policy by selecting an object and setting filter conditions. You can process records that meet any condition, all conditions, or a custom arrangement of conditions.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Filter Records on an Object

Specify records to process with your Data Management Policy by selecting an object and setting filter conditions. You can process records that meet any condition, all conditions, or a custom arrangement of conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5047e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e46 ">To create, edit, and schedule Data Management Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e46 ">Manage Privacy Center Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note These objects and data types aren't supported in Privacy Center.

- External objects
- Big objects
- Setup objects
- Unstructured data (such as data within an attached PDF)

1. On the policy details page, click **Add Object**.
    
    If you don’t see a standard or custom object in the Available Objects panel, check with your admin to make sure that you have the correct user permissions.
2. Under Available Objects, select an object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note The User object has special processing considerations. See [Anonymize Inactive Users](https://help.salesforce.com/s/articleView?id=xcloud.user_object_processing.htm&release=264.0.0&type=5 "With Data Management and Right to Be Forgotten (RTBF) policies, you can anonymize data for users who no longer access your org or Experience Cloud sites. Understand the unique functionality and limitations that apply when processing data on the User object."). You can also scramble user data with the [Apex method](https://help.salesforce.com/s/articleView?id=platform.users_scramble_user_setting.htm&type=5&language=en_US) instead of Privacy Center.
3. Enter an optional description for the object, and then click **Next**.
4. Under Apply Policy, select the conditional logic that you want to use to target records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5047e114">Conditional Logic</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5047e116">Function</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5047e118">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e114 "><strong class="uicontrol">To All Records</strong></td>
                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e116 ">Applies your policy to every record on the object. No filter is applied.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e118 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e114 "><strong class="uicontrol">When All Conditions Are Met</strong></td>
                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e116 ">Applies your policy to records that meet all of the conditions you set.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e118 ">Set a condition that the Account Source equals <kbd>Web</kbd>, and set
                  another condition that the Created Date equals <kbd>January 1</kbd>. If a
                  record’s source is Web and the record was created on January 1, then the record is
                  processed.</td>
              </tr>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e114 "><strong class="uicontrol">When Any Condition Is Met</strong></td>
                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e116 ">Applies your policy to records that meet any of the conditions you set. </td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e118 ">Set a condition that the Account Source equals <kbd>Web</kbd> and
                  another condition that the Created Date equals <kbd>January 1</kbd>. If a
                  record’s source is Web or the record was created on January 1, then the record is
                  processed.</td>
              </tr>
              <tr class="">
                <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e114 "><strong class="uicontrol">Custom</strong></td>
                <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e116 ">
                  <p>Applies your policy according to boolean condition logic that you
                    enter.</p>
                  <p>Limitations:</p>
                  <ul>
                    <li>If you add a cross-object query to your custom filter, you can’t have multiple
                      queries for the same parent and child relationship. For multiple cross-object queries on
                      the same parent object, use custom logic and different child objects. You can’t use AND
                      or OR logic for queries on the same child object. For example, create cross-object
                      queries in the same policy from the Contact object to the Contact.PrimaryAccount and
                      Contact.SecondaryAccount child objects.</li>
                    <li>When you apply a custom logic, filter conditions aren’t supported on cross-object
                      queries. While configuring the cross-object query, under Apply Policy, select
                      <strong class="uicontrol">To All Records</strong>.
                    </li>
                  </ul>
                </td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d5047e118 ">
                  <p>Set the first condition as the Account Source equals <kbd>Web</kbd>,
                    the second condition as the Created Date equals <kbd>January 1</kbd>, and the
                    third condition as the Primary field equals <kbd>True</kbd>. Then set the
                    conditional logic to capture your desired combination of these conditions, such as
                    <kbd>(1 OR 2) AND 3</kbd>.
                  </p>
                  <p style="margin-bottom:0;">You can also filter for records that don’t meet a certain condition by adding
                    <kbd>!</kbd> in your conditional logic. For example, <kbd>(1 OR 2) AND
                      !3</kbd> filters for records that meet either condition 1 or 2 and don’t meet
                    condition 3.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
5. Click **Add Condition**, and then select values for the Object Field, Operator, and Criteria fields.
    
    For conditions with DATETIME fields, select the operators **is within the last** or **is beyond the last** to target a number of days before the policy execution date. For example, to target records with an expiration date that's within 45 days before the policy execution date, use the operator **is within the last** 45 days. Or, to target records with an expiration date that's more than 45 days before the policy execution date, use the operator **is beyond the last** 45 days. To target a specific date, select the operators **is less than** and **is greater than**. For example, set a condition to filter for records with operator **is less than** Aug 17th, 2023 to find records created before that date.
    
    ![Add example condition that All Conditions Are Met](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/data_management_conditions_example.png)
6. Optionally, click **Add Parent Condition**.
    
    Parent conditions check the value of a field that’s up to five levels above in the object hierarchy to determine whether a record is processed. For example, set a parent condition that Case records are processed if the Case > Contact > Account > Billing Zip/Postal Code field has a value of 94105.
7. Optionally, click **Add Cross-Object Query**.
    
    Cross-object queries filter records on the current object using conditions that you apply to a child object. For example, you can use a cross-object query to filter for Account records that have Cases more than a year old. In the Cross-Object Query for Case, add a condition with the Object Field set to Created Date, the Operator set to is beyond the last, and the Number of Days Relative to Policy Execution Date set to 365. You can cross-object query to only one level down in the hierarchy of related objects.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note You can't apply cross-object queries to polymorphic fields, such as the Owner, Who, or What fields. Learn more about [polymorphic fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm#common-polymorphic-fields).
    
    ![Add Cross-Object Query to Case object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/data_management_cross_object_query.png)
    
    1. From the dropdown list, select a child object to query. Next to the related object name is the field that relates the two objects.
    2. Under Add Result Rule, select **True** if you want records that meet your conditions to be processed, or **False** if you don’t want the records to be processed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
        
        Note Records on the related object that you query are never processed by the policy.
8. When you’re finished adding filter conditions, click **Next**.

You’re ready to define how the captured records are masked or deleted from your org.