---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae231478d9736b99b3596fb37dd35ccd8452a8f92a8c874026c55bf97df9937c
title: Apex Triggers for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_apex_triggers_for_insurance_597956.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7d699eee0cce893ad852f40225a26114f4d7ee556900cf07a6d729c34d75076
description: A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.
products:
  - Insurance
release: "264"
---
# Apex Triggers for Insurance

A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.

See [Enabling and Disabling Vlocity Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.insurance_enabling_and_disabling_vlocity_apex_triggers_597899.htm&release=264.0.0&type=5 "You can use Salesforce Custom Settings to enable or disable Vlocity Apex triggers.") to learn how.

## Trigger Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195737e58">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195737e64">
              <p style="margin-bottom:0;">Trigger Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195737e70">
              <p style="margin-bottom:0;">Trigger Handler Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195737e76">
              <p style="margin-bottom:0;">Default On/Off</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d195737e58 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Trigger Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d195737e64 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&amp;release=264.0.0&amp;type=5" title="A&nbsp;trigger&nbsp;is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.">InsuranceContact</a>
              </p>
            </td>

            <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e70 ">
              <p style="margin-bottom:0;">
                <kbd>Party.EnablePartyModel</kbd>
              </p>
            </td>

            <td data-label="Default On/Off" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e76 ">
              <p style="margin-bottom:0;">Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e70 ">
              <p style="margin-bottom:0;">
                <kbd>Producer.EnableAutoRelationship</kbd>
              </p>
            </td>

            <td data-label="Default On/Off" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e76 ">
              <p style="margin-bottom:0;">Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e58 ">
              <p style="margin-bottom:0;">ContentDocumentLink</p>
            </td>

            <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e64 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&amp;release=264.0.0&amp;type=5" title="A&nbsp;trigger&nbsp;is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.">ContentDocumentLink</a>
              </p>
            </td>

            <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e70 ">
              <p style="margin-bottom:0;">
                <kbd>ContentDocumentLink.ShareProductImage</kbd>
              </p>
            </td>

            <td data-label="Default On/Off" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e76 ">
              <p style="margin-bottom:0;">Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e58 ">
              <p style="margin-bottom:0;">Policy (Asset)</p>
            </td>

            <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e64 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&amp;release=264.0.0&amp;type=5" title="A&nbsp;trigger&nbsp;is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.">PolicyAsset</a>
              </p>
            </td>

            <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e70 ">
              <p style="margin-bottom:0;">N/A: This trigger uses Insurance Configuration Custom
                Settings.</p>
            </td>

            <td data-label="Default On/Off" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e76 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e58 ">
              <p style="margin-bottom:0;">Product2</p>
            </td>

            <td data-label="Trigger Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e64 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&amp;release=264.0.0&amp;type=5" title="A&nbsp;trigger&nbsp;is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.">InsuranceProduct</a>
              </p>
            </td>

            <td data-label="Trigger Handler Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e70 ">
              <p style="margin-bottom:0;">
                <kbd>InsuranceProductTrigger</kbd>
              </p>
            </td>

            <td data-label="Default On/Off" class="slds-cell-wrap" style="vertical-align:top;" headers="d195737e76 ">
              <p style="margin-bottom:0;">On</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsuranceContact

The InsuranceContact trigger supports Party Model relationships.

How it works:

If an Account has the record type of AgencyBrokerage, and this Contact has the Producer record type, then a Party relationship is automatically created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Party.EnablePartyModel and Producer.EnableAutoRelationship trigger handlers are off by default. The InsuranceContact trigger is only on when both trigger handlers are on.

## ContentDocumentLink

The ContentDocumentLink trigger supports product image sharing.

How it works:

If you upload a content document for a product, and the document title starts with “prodImage\_” and its visibility is not set to **AllUsers**, then automatically set it to **AllUsers**.

## PolicyAsset

The PolicyAsset trigger supports the automatic creation of the policyholder relationship in a contact center use case. This trigger uses Insurance Configuration Custom Settings rather than a Trigger Setup Custom Setting to turn it on or off.

How it works:

When an Asset is inserted, you automatically create an AssetPartyRelationship record for it if it meets the following criteria:

- The Asset's Record Type matches one of the Types specified in the PolicyRecordTypes custom setting.
- A field specified in either AccountFieldPolicyRoles or ContactFieldPolicyRoles is populated
- The Relationship Type is available.

If an Asset is updated, you automatically create an AssetPartyRelationship record for it if it meets the following criteria:

- The Asset's Record Type matches one of the Types specified in the PolicyRecordTypes custom setting.
- A field specified in either AccountFieldPolicyRoles or ContactFieldPolicyRoles is populated that was null previously.
- The Relationship Type is available.

See [Creating the PolicyAsset Trigger Insurance Configuration Custom Settings](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_policyasset_trigger_insurance_configuration_custom_settings_598117.htm&release=264.0.0&type=5 "The PolicyAsset trigger supports the automatic creation of the policyholder relationship in a contact center use case. This trigger uses Insurance Configuration Custom Settings rather than a Trigger Setup Custom Setting to turn it on or off.") to learn how to enable the Insurance Configuration Custom Settings required for this trigger.

## InsuranceProduct

The InsuranceProduct trigger supports Product Class Plan Renewal (to ensure that the replacementProductId is set when you retire a product), and Benefit Catalog Change tracking.

How it works:

Create/update PriceBookEntry based on StandardPremium\_\_c.

RatingCalcProcedureName\_\_c is populated from the parent product's Product Class if it is empty.

ReplacementProductId\_\_c is required if EnrollmentStatus\_\_c is set to Retired or Inactive.

If the EligibilityCriteria\_\_c, EligibilityCriteriaComments\_\_c, or HelpText\_\_c fields are changed, creates a new ProductConfigurationChangeLog\_\_c record to capture the change.

In addition to the InsuranceProductTrigger, you also need to enable an Insurance Configuration Setup Custom Setting to turn on this trigger. See [Creating the InsuranceProduct Trigger Insurance Configuration Custom Setting](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_insuranceproduct_trigger_insurance_configuration_customsetting_598077.htm&release=264.0.0&type=5 "In addition to the InsuranceProductTrigger, you also need to enable an Insurance Configuration Setup Custom Setting to turn on the trigger.") to learn how.