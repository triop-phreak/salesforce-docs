---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a7e1e61a4901de6b87ec9f55c32431ee2650d494844ff98fe615de149630837
title: Compare Health Insurance Plans and Generate Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_digital_health_insurance_generate_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_digital_health_insurance_generate_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 191a07326dd84491cbe97ee19e413a2647ed8e14b5fbb977c7a97b8fa64dccbf
description: To create a quote by using the guided quote flow, open the quote record and launch the Create Group Insurance Quote action.
products:
  - Health
release: "264"
---
# Compare Health Insurance Plans and Generate Quote

To create a quote by using the guided quote flow, open the quote record and launch the Create Group Insurance Quote action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d125252e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125252e64 ">To compare health insurance plans and generate quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125252e64 ">Digital Health Insurance for Partner Community</td>

          </tr>
        </tbody>
      </table>

1. From the Quotes tab, select a quote.
    
    If you work in Lightning Experience, from the App Launcher, find and select **Quotes**, and then select the quote.
2. Click **Create Group Insurance Quote**.
3. Create or select a group class.
    1. To use an existing class, select a record from the list.
    2. To create a class, click Create, and enter details such as the Name, Code, and Effective Dates.
4. Click **Next**.
5. Create or select a group census.
    1. To use an existing census, select a record from the list.
    2. To upload a census, click **Upload Census**, select your CSV file, and review the field mapping after the upload finishes.
    3. To add members individually, click **Add Member**.
6. Click **Next**.
7. To build the quote, select the catalog that is available for the group.
8. Click **Next**.
9. Add at least two products to the cart.
10. Click **Compare with Gen AI** to review the plan summary and AI-generated recommendations.
11. Review plan differences, such as monthly cost and coverage benefits.
12. Click **Back to Plan Selection**.
13. Click **Save Quote**.