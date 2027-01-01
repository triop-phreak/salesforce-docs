---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 086ad12a0b61cfae68034a83ac681caa9e56b34957502d0b8fdebefaedbab426
title: InsPolicyService:renewPoliciesInBatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__renewpoliciesinbatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__renewpoliciesinbatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 592d2c1cb293e9c925f46e7f128c1c02558faa53e5c5a6bfc9db509778767ef2
description: Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.
products:
  - Insurance
release: "264"
---
# InsPolicyService:renewPoliciesInBatch

Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.

Class: `InsPolicyService`

Method: `renewPoliciesInBatch`

## How it Works

This service initiates multiple Apex jobs and each job renews the policies in batches by invoking `createRenewalPolicy` service internally.

1. The service takes a list of `policyIds`.
2. The service breaks the list into the desired sub-list policies and sends those to the `createRenewalPolicy` service for creation of renewal policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note To understand the limitations and what isn't supported, see [Considerations and Limitations for Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&release=264.0.0&type=5 "Here are some things to keep in mind about Insurance Policies.").

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136746e100">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136746e106">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e100 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e106 ">
              <p style="margin-bottom:0;">The ID of the policy that is to be renewed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136746e153">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136746e159">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e153 ">
              <p style="margin-bottom:0;">
                <code>renewalClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e159 ">
              <p style="margin-bottom:0;">The service class name
                (<code>InsPolicyService.createRenewalPolicy</code>) for creation of
                renewal policies. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e153 ">
              <p style="margin-bottom:0;">
                <code>jobSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e159 ">
              <p>Number of policies to be renewed, per asynchronous Apex
                job.</p>
              <p>This parameter determines how many Apex jobs are
                instantiated, given the number of policies to be renewed.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                    <p>Salesforce allows a maximum five Apex jobs to run in
                      parallel.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e153 ">
              <p style="margin-bottom:0;">
                <code>batchSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136746e159 ">
              <p>Number of policies to be renewed, per batch job. </p>
              <p style="margin-bottom:0;">This
                parameter determines how many batches to run, as per the number of
                policies needed to process within one job. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's an example of the input JSON:

```json
"policyIds": [
     "0YT5w000000Y8MNGA0",
     "0YT5w000000Y8MIGA0",
     "0YT5w000000Y8MDGA0",
     "0YT5w000000Y8M8GAK"
   ]
```

## Output JSON

There's no output JSON for this service.