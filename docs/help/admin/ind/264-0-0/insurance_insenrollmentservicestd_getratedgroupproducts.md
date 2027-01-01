---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0945e9e9cedec9e7158651d41c8eb99d1e20c88de39d2a37164d70a5565d30a
title: InsEnrollmentServiceStd:getRatedGroupProducts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestd_getratedgroupproducts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_getratedgroupproducts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c51c1f8e9c047770d3ece970a0634c32cdfc364c581844a066134d1867810fd
description: Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:getRatedGroupProducts

Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.

Class: `InsEnrollmentServiceStd`

Method: `getRatedGroupProducts`

## How it Works

1. The service first validates input data to verify:
    1. A `flowName` is provided. The provided `flowName` and its version are valid and active.
    2. The `memberPlans` node is present and a valid `censusMemberId` is provided for the node.
    3. The provided `contractId` or `rootPlanId` is valid or if the `contractGroupPlan` of the `rootPlanId` provided is associated with the provided `contractId`.
    4. Only one `memberPlans` node is specified for each `censusMemberId`. At least one primary member is specified in the `memberPlans` node, and only one primary member is specified in the `memberPlans` node.
    5. The member specified belongs to the family and the provided `censusId`.
    6. The specified `rootPlanId` belongs to the provided `contractId`.
    7. The specified `planIds` are valid.
    8. Verifies that the expression set is configured to set the member level premium amount to the `memberPremium` field when `isSaveMemberPremium` input parameter is set to `true`.
2. If the input data is valid, the service calls the rating flow that's provided as `flowName`parameter in the input.
3. The rating flow creates `InsuranceRatingInput`, executes the rating process, and then saves the rating output in `InsuranceRatingOutput`.
4. The service returns rating output, which is the price, after applying employer and employee contribution. The service also applies proration if `IsProrated` flag is set to `true`.
5. The service returns errors with error details in case of any validation or rating flow execution errors.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35616e190">OPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35616e193">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>flowName</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Name of the rating flow used for individual enrollment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>censusId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the group census that contains all census members of the family that need to enroll</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>contractId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the contract that the members belong to and the plans that they enroll in.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>rootPlanId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Required</p>
              <p style="margin-bottom:0;">ID of the root contract group plan of the product for which enrollment is requested</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>isProrated</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If <code>true</code>, premium calculation for the member is prorated based on the policy start date of the group census member.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>isSaveMemberPremium</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Optional</p>
              <p>Indicates if the member-level premium amount has to be calculated and returned to output in members node. The default is <code>false</code>.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You must configure the expression set to populate the member-level premium amount in the <strong class="uicontrol">memberPremium</strong> field, and select the <strong class="uicontrol">Include in Output</strong> checkbox.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>memberPlans</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Required</p>
              <p style="margin-bottom:0;">List of family members and their opted optional coverages</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>userInputs</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The set of input data the rating procedure uses to get the price of the product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>additionalInputs</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Serialised key-value map of additional inputs used for product rating</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e190 ">
              <code>inputKeysList</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e193 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">A comma-delimited list of input keys from the rating inputs used to include in the individual rating results</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
  "flowName": "Rating_Flow",
  "contractId": "800RN000000jyCRYAY",
  "censusId": "0r6RN0000006HOJYA2",
  "rootPlanId": "0rgRN0000000320YAA",
  "memberPlans": [
    {
      "censusMemberId": "0r6RN0000006HNkYAM",
      "planIds": [
        "0rgRN0000000320YAA",
        "0rgRN000000031xYAA"
      ]
    },
    {
      "censusMemberId": "0r6RN0000006HNuYAM",
      "planIds": [
        "0rgRN0000000320YAA",
        "0rgRN000000031xYAA"
      ]
    },
    {
      "censusMemberId": "0r6RN0000006HNuYAM"
    }
  ]
}
```

## Output JSON

Here's the sample output JSON:

`{   "rootPlanId": "0rgRN0000000320YAA",   "standardPremium": 1000,   "termPremium": 750,   "employerContribution": 550,   "employeeContribution": 450,   "members": [     {       "censusMemberId": "0r6RN0000006HNkYAM",       "termPremium": 550,       "standardPremium": 600,       "employerContribution": 350,       "employeeContribution": 200,       "contributionType": "amount"     },     {       "censusMemberId": "0r6RN0000006HNuYAM",       "termPremium": 450,       "standardPremium": 400,       "employerContribution": 200,       "employeeContribution": 250,       "contributionType": "amount"     }   ] }`

Here's the sample output JSON for errors:

```json
{
  "errors": [
    {
      "error": "Specify a member that belongs to this family.",
      "planIds": ["0rgRN0000000320YAA", "0rgRN000000031xYAA"],
      "censusMemberId": "0r6RN0000006HOJYA2"
    }
  ]
}
```