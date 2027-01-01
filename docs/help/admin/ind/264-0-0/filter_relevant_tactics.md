---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2cfcca03360ffecd9107efe5522fb341ca49f34f421ad5bffa6467c394118ab
title: Filter Relevant Tactics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/filter_relevant_tactics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.filter_relevant_tactics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8cb7fa123c621fbbe1ba21960c40051fbc9341db92d2d41c47a29da460a2f9d
description: Update the Customer Anchor query definition's default value so the Link Tactics page in Claims shows only tactics relevant to the promotion, instead of tactics from every customer in the sales org.
products:
  - Consumer Goods
release: "264"
---
# Filter Relevant Tactics

Update the Customer Anchor query definition's default value so the Link Tactics page in Claims shows only tactics relevant to the promotion, instead of tactics from every customer in the sales org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61388e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61388e66 ">To update a query definition in custom metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61388e66 ">CG Cloud System Admin</td>

          </tr>
        </tbody>
      </table>

If you don't select a customer on the Link Tactics page in Claims, the system incorrectly shows tactics from all customers in a Sales organization instead of showing only the tactics that are relevant to the promotion.

To view the relevant tactics, adjust your custom metadata configuration.

1. In Setup, find and select **Custom Metadata Types**.
2. Next to Query Definitions, click **Manage Records**.
3. Select **Filtered Tactic Selection Query**.
4. Go to Query UIs Related List and select **Customer Anchor**.
5. In the Customer Anchor record, update these settings:
    1. Set UI Default Value to **ALL**.
    2. Leave Controls Inclusion/Exclusion empty.
6. Save your changes.

Now, when you link tactics to claims, you see only the tactics related to your promotion even if you haven't selected a customer.