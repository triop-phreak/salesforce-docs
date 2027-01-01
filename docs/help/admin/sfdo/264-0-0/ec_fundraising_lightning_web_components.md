---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e015394526a9684677d4a62cd9958c9ed4a852b4918dc9eab799e53bc95885e
title: Fundraising Lightning Web Components in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_lightning_web_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_lightning_web_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3aab0001b8f5115d62053bf52f73b5e8aecefd1ab2e13663908351984a340f1
description: Fundraising provides screen components that extend the types of input fields available in flow screens.
products:
  - Education Cloud
release: "264"
---
# Fundraising Lightning Web Components in Education

Fundraising provides screen components that extend the types of input fields available in flow screens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121484e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Flow Screen Input Component: Custom Schedule

Lets users add up to 30 custom schedule records to a gift commitment and optionally specify values for user-defined fields on the custom schedule records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| Attribute | Description |
| --- | --- |
| Gift Commitment ID | The ID of the gift commitment record associated with the gift commitment schedule. |
| Additional Fields | A collection of additional fields to show on a custom schedule. |
| Deleted Gift Commitment Schedule IDs | A collection of IDs deleted from the gift commitment schedule. |
| Associated Gift Commitment Schedules | A collection of the gift commitment schedule records associated with the gift commitment. |

## Flow Screen Input Component: Gift Designation

Lets users allocate up to 10 gift designation records to a gift entry or a gift transaction such that total designated percent is equal to or less than 100.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| Attribute | Description |
| --- | --- |
| Designation Type | Indicates whether the gift designation record is to be associated with a gift entry, gift commitment, or gift transaction. Valid values are GIFT\_ENTRY\_DESIGNATION, GIFT\_DEFAULT\_DESIGNATION, and GIFT\_TRANSACTION\_DESIGNATION. |
| Gift Designation Count | Initially, the maximum number of gift designation records to display in the component with a maximum of 10. Updates to the number of gift designation records specified by the user. |
| Total Gift Designation Amount | Initially, the total amount of all gift designations for a gift entry. Updates to the sum of the user-specified gift designations. |
| Gift Designation Information | The gift transaction designation or gift default designation record, containing information like the name, amount, and percent of gift designations to allocate the gift amount to. |
| Gift Designation 1 | Initially, the name of the org-wide default designation or the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the first gift designation. Updates to the name specified by the user for the first gift designation. |
| Gift Designation 1 Percent | Initially, 100 for the org-wide default designation or the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the first gift designation to allocate to a gift entry. Updates to the percent specified by the user for the first gift designation. |
| Gift Designation 1 Amount | Initially, the total gift amount for the org-wide default designation or the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the first amount to allocate to a gift entry. Updates to the designation amount specified by the user for the first gift designation. |
| Gift Designation 2 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the second gift designation. Updates to the name specified by the user for the second gift designation. |
| Gift Designation 2 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the second gift designation to allocate to a gift entry. Updates to the percent specified by the user for the second gift designation. |
| Gift Designation 2 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the second amount to allocate to a gift entry. Updates to the designation amount specified by the user for the second gift designation. |
| Gift Designation 3 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the third gift designation. Updates to the name specified by the user for the third gift designation. |
| Gift Designation 3 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the third gift designation to allocate to a gift entry. Updates to the percent specified by the user for the third gift designation. |
| Gift Designation 3 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the third amount to allocate to a gift entry. Updates to the designation amount specified by the user for the third gift designation. |
| Gift Designation 4 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the fourth gift designation. Updates to the name specified by the user for the fourth gift designation. |
| Gift Designation 4 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the fourth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the fourth gift designation. |
| Gift Designation 4 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the fourth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the fourth gift designation. |
| Gift Designation 5 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the fifth gift designation. Updates to the name specified by the user for the fifth gift designation. |
| Gift Designation 5 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the fifth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the fifth gift designation. |
| Gift Designation 5 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the fifth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the fifth gift designation. |
| Gift Designation 6 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the sixth gift designation. Updates to the name specified by the user for the sixth gift designation. |
| Gift Designation 6 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the sixth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the sixth gift designation. |
| Gift Designation 6 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the sixth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the sixth gift designation. |
| Gift Designation 7 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the seventh gift designation. Updates to the name specified by the user for the seventh gift designation. |
| Gift Designation 7 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the seventh gift designation to allocate to a gift entry. Updates to the percent specified by the user for the seventh gift designation. |
| Gift Designation 7 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the seventh amount to allocate to a gift entry. Updates to the designation amount specified by the user for the seventh gift designation. |
| Gift Designation 8 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the eighth gift designation. Updates to the name specified by the user for the eighth gift designation. |
| Gift Designation 8 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the eighth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the eighth gift designation. |
| Gift Designation 8 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the eighth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the eighth gift designation. |
| Gift Designation 9 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the ninth gift designation. Updates to the name specified by the user for the ninth gift designation. |
| Gift Designation 9 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the ninth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the ninth gift designation. |
| Gift Designation 9 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the ninth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the ninth gift designation. |
| Gift Designation 10 | Initially, the name of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction to allocate to the gift entry as the tenth gift designation. Updates to the name specified by the user for the tenth gift designation. |
| Gift Designation 10 Percent | Initially, the percent of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the tenth gift designation to allocate to a gift entry. Updates to the percent specified by the user for the tenth gift designation. |
| Gift Designation 10 Amount | Initially, the amount of the default designation or transaction designation record for the associated campaign, commitment, opportunity, or gift transaction for the tenth amount to allocate to a gift entry. Updates to the designation amount specified by the user for the tenth gift designation. |

## Flow Screen Input Component: Lookup-Record Fields

Lets users look up a record and displays the selected record's fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This screen component requires Lightning runtime.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121484e517">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121484e520">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Object Retrieval Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">
              <p>The type of action to perform to get gift commitment transaction records. Valid values
                are: </p>
              <ul>
                <li>GET_COMMITMENT_MATCHING: Retrieves commitment details based on the gift received date
                  and the account ID of the donor GET_DEFAULT_DESIGNATIONS: Retrieves gift designation
                  details based on commitment ID</li>
                <li>GET_TRANSACTION_DESIGNATIONS: Retrieves gift designation
                  details based on Transaction ID</li>
                <li>GET_GIFT_ENTRY_DESIGNATION: Retrieves either gift
                  designations related to Campaign or Transaction. Campaign Designations are returned if the
                  Transaction associated Campaign and Campaign passed have are different otherwise, returns
                  the Transaction related Gift Designations</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Output Object API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">
              <p>The label of the record type returned by the component. Valid values are: </p>
              <ul>
                <li>Gift
                  Transaction</li>
                <li>Gift Default Designation</li>
                <li>Gift Transaction Designation</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Donor ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">The account ID associated with the donor record.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Commitment ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">Optional. The ID of the gift commitment record used to retrieve the give designation
              details.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Campaign ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">Optional. The campaign ID to use to retrieve the gift designation details.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Gift Received Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">Optional. The received date used to determine which transactions associated with gift
              commitments to retrieve.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Gift Transaction Records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">A collection of gift transaction records associated with the gift commitment that's
              retrieved.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e517 ">Gift Designation Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121484e520 ">A collection of gift transaction designation or gift default designation records that
              are associated with the gift commitment, gift transaction, or campaign.</td>

          </tr>
        </tbody>
      </table>

## Flow Screen Input Component: Record Detail Lookup

Lets users fetch all fields for a selected lookup record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| Attribute | Description |
| --- | --- |
| Selected Object API Name | The object API name of the user-selected lookup record. |
| Field API Name | The API name of a lookup field on the object specified by Object API Name. |
| Object API Name | The API name of the source object used for the lookup. |
| Label | The label to use for the lookup field on the flow screen at run time. |
| Record ID | The ID of the default record to use for the lookup. |
| Required | Requires users to enter a value before they can move to the next screen. |

## Flow Screen Input Component: Soft Credit

Lets users associate up to 50 soft credit records with a gift entry.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This screen component requires Lightning runtime.

 
| Attribute | Description |
| --- | --- |
| Soft Credit Information | Initially, a JSON string used to populate the default soft credit information attributed to a person or organization for the gift transaction. Updates to a JSON string containing the user-selected soft credit information attributed to a person or organization for the gift transaction. |
| Gift Amount | The amount of the individual gift entry. |