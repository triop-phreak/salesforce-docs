---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf2109d4d58ae5d39b84857faf4761fed00b1d3818749de00fd8eb3618387c32
title: Bulk Workflow Creation Validation Rules in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bulk_start_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12de7c183308cf4129c2b50a5f11095cf2b1b55d3bec2c94445ca8db2e0e6071
description: Review the validation rules that apply when you create workflows from a CSV file in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Bulk Workflow Creation Validation Rules in Regrello

Review the validation rules that apply when you create workflows from a CSV file in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26215e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26215e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Default Column Validations

These validations apply to the default columns in every bulk workflow creation template.

  
| Column | Validation | Error or Warning |
| --- | --- | --- |
| Name | Required field. The value must be unique for each row in the CSV. | Error |
| Tags | All tags must exist in the workspace. Enter multiple tags as a comma-separated list. | Error |

## Custom Intake Field Validations

The following validations apply to custom intake fields configured in the blueprint.

  
| Field Type | Validation | Error or Warning |
| --- | --- | --- |
| All Fields | Required fields must have a value. | Error |
| Checkbox | Value must be `true` or `false` (case insensitive). | Error |
| Currency | Value must respect the configured minimum and maximum for the field. Value must respect the number of decimals configured for the field. | Error |
| Date | Value must respect the date range configured for the field. Valid formats: MM/DD/YYYY, YYYY-MM-DD, or other date-compatible formats. | Error |
| Document | The filename must be included in the uploaded documents. File extensions must match the field options. External links are supported only if the field permits them. Document filenames can include these special characters: `!"*#$%&/()-.` New line characters aren’t allowed. | Error if required field. Warning if optional field and filename not found. |
| Email | Value must be a valid email format. | Error |
| Multi-Select | Values must match one of the configured options (case insensitive). Enter multiple values as a comma-separated list. | Error |
| Number | All characters must be numbers. Value must respect the configured minimum and maximum for the field. Value must respect the number of decimals configured for the field. | Error |
| People | Value must be a valid email format. Enter multiple emails as a semi-colon separated list. Duplicate emails in the same field aren't supported. A single value is required when the multi-value toggle is off. If the user exists in the workspace, validation passes. If the user doesn't exist and you have the required access to add users, the validation passes with a warning and the user is invited when the workflow is created. If the user doesn't exist and you don't have the access required to add users, validation fails with an error. | Warning if the user doesn't exist and you have the required access. Error if otherwise. |
| Phone | The value must be a valid phone number format. | Error |
| Role | User must have a role in the workspace. | Error |
| Select | The value must match one of the configured options (case insensitive). | Error |
| Text | Value must respect the configured minimum and maximum characters for the field. | Error |
| Workflow Owner | The user must be an internal user and must exist in the workspace. | Error |