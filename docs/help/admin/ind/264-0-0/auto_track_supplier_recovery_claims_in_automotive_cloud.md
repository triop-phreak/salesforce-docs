---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa9a65a1bcfe37d9730cf652c4c34969ad2ab8446708489c92fe15ec9636279
title: Track and Adjudicate Supplier Recovery Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_track_supplier_recovery_claims_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_track_supplier_recovery_claims_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 742cdd84bf00661a20aa5a2eb71489b6f65696a11a9581f496f4e1b0c180af7a
description: A claims adjudicator on the supplier's side reviews the supplier recovery claim from the original equipment manufacturer (OEM) and collaborates with the supplier recovery specialist at the OEM to process the claim. Adjust the details of a supplier recovery claim based on your OEM contract terms from the Automotive Experience Cloud site.
products:
  - Automotive
release: "264"
---
# Track and Adjudicate Supplier Recovery Claims

A claims adjudicator on the supplier's side reviews the supplier recovery claim from the original equipment manufacturer (OEM) and collaborates with the supplier recovery specialist at the OEM to process the claim. Adjust the details of a supplier recovery claim based on your OEM contract terms from the Automotive Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99876e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99876e63 ">To review and update Claims, Claim Items, Claim Coverages, Claim Coverage Payment
              Details, and Claim Participants:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99876e63 ">Warranty Supplier Recovery for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

OEM admins create an Experience Cloud site for suppliers to adjudicate supplier recovery claims. They create a list view of claims with Supplier Recovery Claim value for the Claim Type Code and list the permitted statuses for the Status field.

Make sure that your admin adds the relevant fields to the page layouts for the supplier recovery claim objects. Also, check whether you have the required field-level permissions.

Review and adjudicate a supplier recovery claim.

1. Log in to your Automotive Experience Cloud site.
2. Find and select **Claims** from the navigation menu.
3. From the list view, open the claim record of the type Supplier Recovery Claim that you want to review and adjudicate.
4. Review the related claim information in the claim item, claim coverage, and claim coverage payment detail records.
5. Adjudicate the claim and specify the adjusted amount for each of the claim coverage payment detail records.
6. Update the claim to the relevant status, and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Jiyoo Group, a supplier, has received two supplier recovery claims from Neo Motors, an automotive OEM, for the Neo Sedan NXi vehicle. The claims adjudicator at Jiyoo Group logs in to their experience cloud site to review and adjudicate the claims.

- One supplier recovery claim has Neo Battery as the causal part with a claim coverage called "Overheating Battery."
- The other supplier recovery claim has Neo Spark Plug as the causal part with a claim coverage called "Defective Spark Plug."

For Overheating Battery, there's one claim coverage payment detail record of the Replaced Part charge type. The replacement part is Neo Battery, with a quantity of one and a claimed amount of US$2,000. The claims adjudicator specifies $1,750 as the adjusted amount. So, the total adjusted amount for this supplier recovery claim is $1,750.

For Defective Spark Plug, there are two claim coverage payment detail records.

- The first claim coverage payment detail record is of the Replaced Part charge type. The replacement part is Neo Spark Plug, with a quantity of one and a claimed amount of $800. The claim adjudicator specifies $750 as the adjusted amount.
- The second claim coverage payment detail record is of the Expense charge type. The claimed amount is $100. The claim adjudicator specifies $50 as the adjusted amount.

So, the total adjusted amount for this supplier recovery claim is $800.

The claims adjudicator goes back to the claim records to review the final rolled-up adjusted amounts. Then, the claims adjudicator updates the status to **Approved** for both the claims and saves the changes.