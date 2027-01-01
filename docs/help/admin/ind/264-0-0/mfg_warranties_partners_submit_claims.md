---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74481eac4cff5ddb163221c3c907807b86b0c59e990b0d50d7dc2d73b969df25
title: Submit Warranty Claims from Your Manufacturing Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_partners_submit_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_partners_submit_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 758a16133886ccab8e9f94eca1415c275c3712bd2e57a99bdd9a808e5de9ce51
description: Partners and distributors can effortlessly submit warranty claims to the manufacturer and track claim status and approved amounts using the Manufacturing Experience Cloud site. Partners can capture details about the warranty claim by creating Claim, Claim Item, Claim Coverages, Claim Coverage Payment Details, and Claim Participant records. Manufactures can also create records on behalf of their partners when partners give warranty claim information through channels like chat, mobile, and email.
products:
  - Manufacturing
release: "264"
---
# Submit Warranty Claims from Your Manufacturing Portal

Partners and distributors can effortlessly submit warranty claims to the manufacturer and track claim status and approved amounts using the Manufacturing Experience Cloud site. Partners can capture details about the warranty claim by creating Claim, Claim Item, Claim Coverages, Claim Coverage Payment Details, and Claim Participant records. Manufactures can also create records on behalf of their partners when partners give warranty claim information through channels like chat, mobile, and email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36927e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36927e66 ">To create and update Claims, Claim Items, Claim Coverages, Claim Coverage Payment
              Details, and Claim Participants</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36927e66 ">Warranty Management for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to your Manufacturing Experience Cloud site.
2. To record high-level information about a warranty claim, create a claim.
    1. On the Claims tab, click **New**.
    2. Provide the required details.
        
        See [Claim Fields in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims.htm&release=264.0.0&type=5 "A warranty claim is a request made by a partner, dealer, or distributor to the manufacturer to repair, replace, or provide a refund for a defective asset. Capture high-level information about a warranty claim such as its type, reason, and account in Claim records. Review the fields available on the Claim record.").
    3. Save your changes.
3. To record information about the work to be performed on a defective asset, create a claim item.
    1. From a Claim record, on the Claim Items related list of the Related tab, click **New**.
    2. Provide the required details.
        
        See [Claim Item Fields in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_items.htm&release=264.0.0&type=5 "Create Claim Item records to capture information about the work to be performed on a defective asset related to a claim. Record granular information about a defective asset such as its usage, fault date, and repair date. Review the fields available on the Claim Item record.").
    3. Save your changes.
4. To record information about a causal part in a defective asset, create a claim coverage.
    1. On the Claim Coverage tab, click **New**.
    2. Provide the required details.
        
        See [Claim Coverage Fields in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverages.htm&release=264.0.0&type=5 "There can be multiple parts in a defective asset that cause the issues related to a claim. Create a claim coverage for each causal part in a defective asset that requires repair or replacement. Capture detailed information about the defective asset such as its associated warranty, fault code, and coverage type. Review the fields available on the Claim Coverage record.").
    3. Save your changes.
5. To record information about an expense, labor service, or part replacement for a causal part in a defective asset, create a claim coverage payment detail.
    1. From a Claim Coverage record, on the Claim Coverage Payment Details related list of the Related tab, click **New**.
    2. Provide the required details.
        
        See [Claim Coverage Payment Detail Fields in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverage_payment_details.htm&release=264.0.0&type=5 "To rectify a causal part in a defective asset for a warranty claim, your company can incur multiple expenses, perform different labor services, and replace various parts. Create a Claim Coverage Payment Detail record to capture detailed information about each expense, repair, and labor service for a causal part. Warranty claim adjudicators can adjudicate warranty claims by determining the adjusted amount on a claim coverage payment detail. Review the fields available on the Claim Coverage record.").
    3. Save your changes.
6. To associate a stakeholder with a warranty claim, create a claim participant.
    1. From a Claim record, on the Claim Participant related list of the Related tab, click **New**.
    2. Provide the required details.
        
        See [Claim Participant Fields in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_participants.htm&release=264.0.0&type=5 "Associate multiple stakeholders with a warranty claim using Claim Participant records, for example, a dealer representative, an end customer, and a service technician. By capturing information about the stakeholders related to a warranty claim, warranty claim adjudicators can easily contact them to solicit additional information or request clarification. Review the fields available on the Claim Participant record.").
    3. Save your changes.