---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecedede33651050aeb73ebadcc2dcf2c0d1c73cf522e2ade10d76d59e96aabf0
title: Enable Quote Creation Without a Related Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/cpq_quotes_without_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.cpq_quotes_without_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d7e29979481f4ba0a3b3d1ea37ae69986e787a81b8ec5e90397fe849c1d43e8
description: Sales reps can now fast-track deals by creating quotes without first creating an opportunity, speeding up delivering quotes to their customers for review. This feature allows sales departments who don’t use opportunities to use quoting.
products:
  - Sales Cloud
release: "264"
---
# Enable Quote Creation Without a Related Opportunity

Sales reps can now fast-track deals by creating quotes without first creating an opportunity, speeding up delivering quotes to their customers for review. This feature allows sales departments who don’t use opportunities to use quoting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with a Sales Cloud license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura, LWR, and Visualforce sites</a>&nbsp;accessed through Lightning Experience in the same editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45034e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45034e82 ">To create quotes with or without opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45034e82 ">Sales Cloud license and access to quotes</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter quote in the Quick Find box, and then select **Quote Settings**.
2. Select **Create Quotes Without a Related Opportunity**, and then click **Save**.
3. Select a page layout if you’re enabling quotes for the first time, and then save your changes.
    
    The quote page layout can’t contain formulas or lookups to formulas that refer to the fields on the Opportunities object.
4. In Setup, search for sharing to find the Sharing Settings page.
    1. Find the Quote object, select **Edit**, and then set the Default Internal Access from Controlled by Parent to Private. Click **Save**.
    2. Find the Quote Sharing Rules section by scrolling down the page, and then click **New**. Create a quote sharing rule for quote objects. You must set up a rule because no parent record exists for the quote to inherit sharing settings.
5. To create a quote, select the Quotes tab on the page header, and then click **+New Quote**.

- Creating or selecting an opportunity for your new quote is optional.
- Choose a different opportunity at a later time.
- You can change the quote owner during quote creation.
- Associate your new quote to an account. This association is optional, but recommended because an account is required to convert the quote to an order.
- A new QuoteAccount field has been added to the page layout for you to specify an account on the quote. The Account field from the opportunity lookup isn’t filled in. Instead, the QuoteAccount field is used to see an account in the view.