---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d63aa37487c224dd9f071215cd94e8244e38aa027c8b19dbd874643e94b6f072
title: Create a Decision Table for Vehicle and Asset Lending Proposals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_decision_table_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_decision_table_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25af5fecbb433deea44f579db36858730880a0e1614bbe1395ca1e1019986719
description: Use products as input and get the list rate as output for each financial product such as a vehicle loan or lease. Create a decision table that can be used in a pricing procedure to dynamically get the interest rates for a loan or lease.
products:
  - Automotive
release: "264"
---
# Create a Decision Table for Vehicle and Asset Lending Proposals

Use products as input and get the list rate as output for each financial product such as a vehicle loan or lease. Create a decision table that can be used in a pricing procedure to dynamically get the interest rates for a loan or lease.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107513e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107513e63 ">To create a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107513e63 ">Rule Designer Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Table**, and then click **Next**.
4. Enter Product List Rate Decision Table as the name.
5. Enter ProductListRateDT as the API name.
6. For Application Usage, select **Pricing**.
7. For Decision Table Type, select **Advanced**.
8. Click **Create Decision Table**.
9. Click **Save & Next**.
10. Select **Salesforce Object** as the source.
11. For Source Object, select **Product List Rate**.
12. For Source Object Field, select **ProductId** in the Conditions section.
13. Select condition type as **All conditions are met (AND)**.
14. For Source Object Field, select **ListRate** in the Results section.
15. Click **Save & Next**.
16. For Filter Result by, select **Output Order**.
17. Click **Save & Next**.
18. Preview the decision table and click **Finish**.
19. Activate the decision table.