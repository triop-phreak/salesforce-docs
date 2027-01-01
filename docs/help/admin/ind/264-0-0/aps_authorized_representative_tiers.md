---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 826e70fcca6be70acf44ae7cabdba2d94c9c0654504b27ee2c8e86c50c3f389b
title: Configure Authorization Tiers for Authorized Representative
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_authorized_representative_tiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative_tiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75a8794853467279b1def1e5903b649e3c8c5d9de54baa2cbf91c7f117b38286
description: Define the authorization tiers your agency uses, optionally link a tier to a specific benefit, and attach the Authorization Form Text records that carry consent wording.
products:
  - Public Sector
release: "264"
---
# Configure Authorization Tiers for Authorized Representative

Define the authorization tiers your agency uses, optionally link a tier to a specific benefit, and attach the Authorization Form Text records that carry consent wording.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28782e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28782e60 ">To create and manage authorization tiers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28782e60 ">Authorized Representative Access for Public Sector</td>

          </tr>
        </tbody>
      </table>

From the App Launcher, find and select **Benefits**, and confirm that a Benefit record exists for each program that you support.

Your agency defines its own authorization tiers, such as Limited Access, Standard Access, and Full Financial Access. The product doesn't predefine them.

An Authorization Tier Definition can apply to all benefits. Create a Benefit Authorization Tier Definition only when a benefit needs its own tier. Each tier can also relate to Authorization Form Text through Data Use Purpose and Authorization Form, which makes the right consent wording appear at intake. Data Subject on each Authorization Tier Data Use Purpose record decides which consent section a statement appears in.

1. From Setup, in Object Manager, open **Authorization Tier Definition**, select **Fields & Relationships**, and then select **Tier Type**.
    
    If Tier Type has no active values, add or activate one value for each tier that your agency uses.
2. From the App Launcher, find and select **Authorization Tier Definitions**, and create a record for each tier.
    
    Select its Tier Type, and then set Effective Start Date, Effective End Date, and Default Revocation Interval. Default Revocation Interval is the number of days that an authorization lasts before it expires. Salesforce generates the Name field, so a tier's identity is its Tier Type.
3. If a benefit needs its own tier, from the App Launcher find and select **Benefit Authorization Tier Definitions**, and create a record that links that benefit to the Authorization Tier Definition.
    
    Skip this step when a tier applies to all benefits. A benefit can carry more than one tier.
4. From the App Launcher, find and select **Data Use Purpose**, **Authorization Form**, and **Authorization Form Text** in turn.
    
    In each object, create or link the records that carry your consent wording. The consent Omniscripts read their wording from these records, so what you enter is what applicants and representatives see at intake.
5. From the App Launcher, find and select **Authorization Tier Data Use Purposes**, and create one record for each consent statement that a tier presents.
    
    Set Authorization Tier Definition, set Data Use Purpose to the record that carries the statement's text, and set Data Subject to Authorized Representative or Primary Applicant so the statement appears in the matching consent section. If a tier has no Data Use Purpose for Authorized Representative, that consent section doesn't appear.