---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 583ef38fba5b7717d8681b47cf7ec2571f7f50867f9553f9c91331c54fa8848a
title: InsPolicyService:verifyCoverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__verifycoverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__verifycoverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d35e898e86d310f6af9165680097ef9dd8d0e39ab12c165b0ae0f7c3407ab2a
description: Use this service to verify valid insurance coverage for a policyholder who is filing a claim.
products:
  - Insurance
release: "264"
---
# InsPolicyService:verifyCoverage

Use this service to verify valid insurance coverage for a policyholder who is filing a claim.

Class: `InsPolicyService`

Method: `verifyCoverage`

## How It Works

1. The service takes the `DateOfLoss` and the `PerilProductCode` as entered by the user.
2. Uses the `PolicyNumber` or the `PolicyHolder` and `InsuredItemName` to find the policy.
3. Compares the policy effective dates with the `DateOfLoss` to verify that the loss occurred while the policy was in effect.
4. Uses the `PerilProductCode` to find the `PerilProduct`, and compares the `PerilProduct` to the coverages in the policy to verify whether the `PerilProduct` is included in the coverages of this policy.
5. Returns `"Covered":true` and a list of coverages if the loss is covered. Returns `"Covered":false` if the loss is not covered.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d339403e132">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d339403e138">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e132 ">
              <p style="margin-bottom:0;">
                <code>DateOfLoss</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e138 ">
              <p>
                <code>%lossDateTime%</code>
              </p>
              <p>or</p>
              <p>
                <code>“YYYY-MM-DD
                            HH:MM:SS”</code>
              </p>
              <p>Required.</p>
              <p style="margin-bottom:0;">The date of the
                insurance policyholder's loss.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e132 ">
              <p style="margin-bottom:0;">
                <code>PerilProductCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e138 ">
              <p>
                <code>%perilCodes:ClaimProduct%</code>
              </p>
              <p style="margin-bottom:0;">The
                code associated with the peril that the policyholder reports as what
                happened.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e132 ">
              <p style="margin-bottom:0;">
                <code>PolicyNumber</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e138 ">
              <p>
                <code>%policyNumber%</code>
              </p>
              <p style="margin-bottom:0;">The
                policyholder's policy number.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e132 ">
              <p style="margin-bottom:0;">
                <code>PolicyHolder</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e138 ">
              <p>
                <code>%PolicyHolder%</code>
              </p>
              <p style="margin-bottom:0;">The
                <code>asset.account.name</code> value.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e132 ">
              <p style="margin-bottom:0;">
                <code>InsuredItemName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d339403e138 ">
              <p>
                <code>%InsuredItemName%</code>
              </p>
              <p style="margin-bottom:0;">The
                name of the item the policy insures. For example Toyota Prius
                2018.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns a `"Covered":true/false` value. If `"Covered":true`, the service also returns a list of coverages this policy covers for this peril. The insuredItem detail includes other policy information, such as `SerialNumber` (`PolicyNumber`).

```
{
	"result": {
		"covered": true,
		"Coverages": {
			"ProductCode": "PP",
			"ProductName": "Personal Property",
			"limitCoverageC": "200000",
			"PremiumAmount": 23.9,
			"Name": "Personal Property"
		},
		"InsuredItem": {
			"ProductCode": "rentDwelling",
			"ProductName": "Rental Unit",
			"dwBuildingAge": "7",
			"dwBurglarAlarm": false,
			"dwBusUse": "office",
			"dwCentralAlarm": false,
			"dwCentralFire": false,
			"dwDeadBolt": true,
			"dwDistanceFire": "4",
			"dwSmokeDetector": true,
			"dwTerritory": "1",
			"Name": "UnitNameTest"
		},
		"SerialNumber": "RentSUPER-UN-000022-2018-",
		"Id": "02i6F000004JSuWQAW"
	}
}
```