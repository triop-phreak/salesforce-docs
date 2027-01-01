---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78eaa33de521d84e25f0e387b48887b0d62127faae0fa282d574c605912e395f
title: Business Owners Quote OmniScript Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_business_owners_quote_omniscript_flow_520472.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_quote_omniscript_flow_520472.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19ba955fb9277be0a0b0b00bee7aa0bb6a94a7f82dfa34e9b8c88107d57700bb
description: The quoting flow for Business Owners' insurance is run by the BOP Quote OmniScript. Depending on the user, this OmniScript from be launched from different applications.
products:
  - Insurance
release: "264"
---
# Business Owners Quote OmniScript Flow

The quoting flow for Business Owners' insurance is run by the **BOP Quote** OmniScript. Depending on the user, this OmniScript from be launched from different applications.

The business owners quote for Economy and Superior Business products uses the OmniScript:

- List Name: **bop/Quote**
- OmniScript Name: **BOP Quote**

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387441e75">
              <p style="margin-bottom:0;">If you are:</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387441e81">
              <p style="margin-bottom:0;">Launch the OmniScript from:</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If you are:" class="slds-cell-wrap" style="vertical-align:top;" headers="d387441e75 ">
              <p style="margin-bottom:0;">Internal Insurance Agent</p>
            </td>

            <td data-label="Launch the OmniScript from:" class="slds-cell-wrap" style="vertical-align:top;" headers="d387441e81 ">
              <p>Interaction Console (Lightning)</p>
              <p style="margin-bottom:0;">Vlocity Admin (Newport)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If you are:" class="slds-cell-wrap" style="vertical-align:top;" headers="d387441e75 ">
              <p style="margin-bottom:0;">Vlocity Admin</p>
            </td>

            <td data-label="Launch the OmniScript from:" class="slds-cell-wrap" style="vertical-align:top;" headers="d387441e81 ">
              <p style="margin-bottom:0;">Vlocity Admin (Newport)</p>
            </td>

          </tr>
        </tbody>
      </table>

The Quote OmniScript calls two other OmniScripts:

- MatchorCreateAccountContacts1
- QuoteWrapUp

For information on the quoting process for Essential Business Product, see the [Commercial quoting process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.").

## How Business Owners Quote OmniScript Flow Works

Let's go through what users interacting with the Business Owners Quote OmniScript will see.

The workflow starts with providing basic business information. The **Effective Date** defaults to today but can be updated.

![Illustrates the intro screen in the Business Owners quote workflow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/businfo.png)

Next, the user enters information about the business to be insured.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

You can click **AutoFill** on any page to fill out data quickly when you test this OmniScript.

![Illustrates the screen to enter property information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propinfo.png)

The user then has to pick a base package. The data collected so far maps to the attribute values defined on the product model. This data is transformed into a format that is expected by the get rated products service to calculate the product prices.

![Illustrates the screen to select the business owners product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/basepckg.png)

Now it's time to review the coverages, make changes to any of the values, and add, remove, or modify values on optional coverages. If you make any changes here, the reprice service is invoked that then returns the updated prices.

![Illustrates the screen to modify coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/config.png)

Then the user sets up their account by either searching for an existing account or creating a new one.

![Illustrates the screen to set up user accounts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/setupac.png)

Lastly, this OmniScript calls the QuoteWrapUp OmniScript to conclude the quoting process. The UI displays the quote number, the total annual premium, and the date the quote expires.

![Illustrates the confirmation screen for the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/wrap.png)

## What's In It - Business Owners Quote OmniScript Flow

The Business Owners Quote is LWC Enabled. It's also available in the new Visual Design Studio, so that's what the screenshot of the OmniScript structure shows.

This is the complete structure of the Business Owners Quote OmniScript:

![Illustrates the Business Owners quote OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/bopquote.png)