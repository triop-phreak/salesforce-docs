---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44564fc82feb69aba358e3cbba66929ae98596b461f81e4f8ae835382f9dfbb
title: InsCensusService:createAccounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__createaccounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createaccounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93feb089a6964e1960c0b428711c2e0633dc5f1e82feb42807906cce1efeabc2
description: Use this service to create Person Accounts for the members in the given census.
products:
  - Insurance
release: "264"
---
# InsCensusService:createAccounts

Use this service to create Person Accounts for the members in the given census.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:createUpdateAccounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&release=264.0.0&type=5 "Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the duplicateKeys parameter.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `createAccounts`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Person Accounts must be enabled in the org when using this service.

## How it Works

To create person accounts for the members in the given census, this service:

1. Uses the `censusId` to retrieve the list of `GroupCensusMember__c` records.
2. Then it creates a Person Account for each `censusMember.`
3. Creates an ACR (AccountContactRelation) record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    ACR.accountId = groupAccountId
    
    ACR.ContactId = PersonContactId of the created Person Account
4. Updates the `AccountId__c` and `ContactId__c` fields of the census member.
5. Sets `GroupCensusMember__c.AccountId__c` as the Id of the newly created Person Account and `GroupCensusMember__c.ContactId__c` as the corresponding `PersonContactId`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51580e148">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51580e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of census to retrieve the group
                members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>personAccountRecordType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p>Optional.</p>
              <p>Name of the person account record type to be
                associated with the created person accounts.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>If the value isn’t passed, it defaults to
                      "Person Account."</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>batchSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p>Number of records to be processed per batch
                job.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>Supported only for small and medium groups
                      (up to 900 records which includes both primary members and
                      dependents).</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>jobSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p>Number of records to be processed per
                asynchronous Apex job.</p>
              <p>This parameter determines how many apex jobs
                are instantiated, given the number of records.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>Salesforce allows a maximum five apex jobs
                      to run in parallel.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>portalUsersOnly</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p style="margin-bottom:0;">Notifies the community admin to create or
                configure the community users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e148 ">
              <p style="margin-bottom:0;">
                <code>duplicateKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51580e154 ">
              <p>Comma-delimited field names. This option
                checks for duplicate fields.</p>
              <p>Example:&nbsp;FirstName,&nbsp;LastName,&nbsp;BirthDate</p>
              <p style="margin-bottom:0;">If this option isn’t used, all the duplicate
                fields are ignored.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

There’s no input JSON required for this service.

## Output JSON

The output JSON is a list of account Ids of successfully created Person Accounts.

```json
{  
  "accountIds": [
    "0015e00000JWzpKAAT",
    "0015e00000JWzpLAAT",
    "0015e00000JWzpMAAT"
  ],
  "error": "OK"
}
```