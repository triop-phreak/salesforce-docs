---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f2eeda190c1125f0ee52d5a5a963aefd266270372db334164ff6a2602a5734
title: Set Up the File a Claim Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_file_claim_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_file_claim_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39377223491f9effab79ea03ab902dc686db9dc4a4300771bdd1666768a1c154
description: Activate the Integration Procedure and the Omniscript guided flow that injured workers can use to file workers’ compensation claims.
products:
  - Public Sector
release: "264"
---
# Set Up the File a Claim Flow

Activate the Integration Procedure and the Omniscript guided flow that injured workers can use to file workers’ compensation claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64413e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64413e63 ">To activate Integration Procedures and Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64413e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

## Activate the Integration Procedure

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Make note of the namespace prefix for the Omnistudio package.
3. From the App Launcher, find and select **Omnistudio Integration Procedures**.
4. Expand **SocialInsurance/CreateIndividualApplicationAndClaim**, and then select **CreateIndividualApplicationAndClaim (Version 1)**.
5. At the bottom of the Structure panel, select **Save-Responses**.
6. In the Properties panel, confirm that the Remote Class is <Omnistudio-namspace-prefix>.StoreResponses. If necessary, edit it to include the namespace prefix for your installed Omnistudio package.
7. In the Structure panel, select **Procedure Configuration**.
8. Click **Activate Version**.

## Activate the Omniscript

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SocialInsurance/FileClaim**, and then select **File A Claim (Version 1)**.
3. Click **Activate Version**.