---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c882d062ff827e0cd4ea2c8ddaed66130f9dd51948d4cebcb7d39498f76f319e
title: Configure Sequence Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_sequence_policies_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_sequence_policies_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b56a86ab02650efe6edb9c238d5ab07531be05fdcfec5a93629356437a9c311
description: Define the sequential number structure and the filters for choosing which invoice or credit memo records to number.
products:
  - Revenue Cloud
release: "264"
---
# Configure Sequence Policies

Define the sequential number structure and the filters for choosing which invoice or credit memo records to number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d221460e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221460e73 ">To configure sequence policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221460e73 ">
              <p>Billing Admin permission set </p>
              <p> OR </p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

To configure sequence policies, your Billing Admin must [turn On Sequential Numbering](https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&release=264.0.0&type=5 "Apply unique, gapless sequence numbers to transaction records to ensure financial compliance and a clear audit trail. You can also mandate assigning an invoice number to every posted invoice.").

1. From the App Launcher, find and select **Sequence Policies**.
2. Click **New**.
3. Enter a sequence policy name.
4. If necessary, enter a description.
5. Select the target object for which you’re creating the sequence policy.
6. Specify the sequence policy's effective date and time range.
7. To activate the sequence policy, select **Active**.
    
    You can also create draft sequence policies and activate them later.
8. To generate and assign continuous sequential numbering to the target object records, select **Enforce gapless sequence**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Select this option to ensure sequential numbers are gapless. Any skipped or unassigned numbers are stored in the Sequence Gap Reconciliations records and reassigned to - to the target object records to maintain continuity.
9. Set selection conditions to determine which sequence policy is applied to a target object record.
    
    If you don't specify any selection conditions, all eligible posted - target object records are automatically assigned a number.
10. Enter the sequence start number from which the sequential numbering begins.
11. To determine the value by which the sequential number increases, specify an increment value.
12. To indicate the last sequence value in the series, enter a maximum sequence number.
13. If you need the date, month, year, or fiscal year information to be included in the invoice and the credit memo number, select the date stamp format.
14. To indicate the minimum desired number of digits for the sequence number, add a minimum sequence number width.
    
    If the generated sequence number is shorter than this width, it’s prepended with zeros. For example, if the width is 5 and the generated sequence number is 123, the sequence value becomes 00123.
15. Construct your sequence pattern with static text, placeholders, and fields from the target object.
    
    The sequence pattern combines static text, such as prefixes or separators, with dynamic values. {SequenceValue} is required. You can also include {Date} and fields from the selected target object, such as invoice or credit memo.
    
    After you select a target object, use Insert Field to add standard, custom, or formula fields. Supported field types are text, number, date, and text area. Combine multiple fields with static text in one pattern. The complete pattern can be up to 255 characters.
    
    The {Date} placeholder is replaced with a date in the date stamp format defined in the sequence policy. Supported formats are MM-DD-YYYY, MM-YYYY, YYYY-YY (Fiscal Year), and YYYY.
16. Save the changes.

Sequential numbering is applied to invoice or credit memo records when they are posted. When you set up sequence policies, make sure to define a unique policy that resolves for invoice or credit memo records that meet a specific set of conditions.

You can edit a sequence policy only when it’s in draft status. After activation, you can't edit the Increment Number, Sequence Pattern, and Target Object fields. You can also delete a deactivated sequence policy if it isn’t associated with any invoice and credit memo record.