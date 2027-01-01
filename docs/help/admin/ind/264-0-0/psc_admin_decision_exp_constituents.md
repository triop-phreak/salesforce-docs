---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8fbfe9fcc61bffe103e873e9077c6de90cdca75a6439f890b6fb52fa63d8913
title: Share Decision Explanations with Constituents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_decision_exp_constituents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_decision_exp_constituents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6072b32179613256e124c91688d55da1d7d532f3994d6bd4025763bcd924d647
description: Give constituents insights into the reasoning behind application decisions in your Public Sector Experience Cloud site.
products:
  - Public Sector
release: "264"
---
# Share Decision Explanations with Constituents

Give constituents insights into the reasoning behind application decisions in your Public Sector Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86087e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86087e63 ">To create, customize, and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86087e63 ">View Setup and Configuration AND Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

Share your reasoning for decisions with constituents for these objects.

- Individual Application
- Business License Application
- Account

Add the Explainability Action Log component to the application pages in your portal so that constituents can see the explanations for their application status.

1. From Setup, in the Quick Find box, search for Digital Experiencesand select **All Sites**.
2. Click **Builder** for your site.
3. Go to the record detail page for the Individual Application object.
4. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), scroll to the **Explainability Action Log**, and drag it to the editable content region of the page.
5. Repeat these steps to add the Explainability Action Log component to the Business License Application or Account page.
6. Publish your changes.