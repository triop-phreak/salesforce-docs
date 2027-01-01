---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3bb916b68b1c5633bb8e54d837769bee80b93b12369bc4692d0393c7ec2228a
title: Create a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_redemption_chart_using_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_redemption_chart_using_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21f325db48d0db316aab1c1ef23b1949bc3b7e6b27d7f1ef70228d669085a082
description: Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or custom metadata type that the decision table must read. Select one or more output fields. The output fields contain the values that provide the outcomes.
products:
  - Loyalty Management
release: "264"
---
# Create a Decision Table

Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or custom metadata type that the decision table must read. Select one or more output fields. The output fields contain the values that provide the outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62547e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62547e66 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62547e66 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Let’s say a loyalty member of New Airlines has Tier Points totaling about 5000 points from the previous transactions. The member decides to redeem some points to purchase a business class ticket.

As an admin, you can automate the point redemption process. In this example, we create a flow that redeems non-qualifying points for members based on the class of ticket that they purchase.

1. Create a custom object **Redemption Chart** with Product and Price as the input and output fields for your decision table.
2. Create records for the Redemption Chart as defined in the following Redemption Catalog.
    
    | Product | Points |
    | --- | --- |
    | Business Class Seat | 3000 |
    | Economy Class Seat | 2000 |
3. From Setup, in the Quick Find box, enter **Decision Tables**, and then select **Decision Tables**.
4. Click **New**.
5. Enter a name and description for the decision table.
6. From Decision Table Type, select **Standard**.
7. Click **Next**.
8. In the source object, select Redemption Chart object.
9. Click **Next**.
10. From the **Use As** list, select **Input** field for **Product**.
11. From the **Use As** list, select **Output** field for **Points**.
12. Save your changes.