---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d623235b49dea1c943408628bcec4666d82e19d5271511b6fffebce4637cdf7d
title: Create a Field to Store a KPI Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_mapkpi_create_attributes_for_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_mapkpi_create_attributes_for_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a031fa3bccccadc0fd0e3fe2492d816157bf96aa65989a69f4e2f5b181d485f8
description: Create a custom number field on an object such as Advanced Promotion, Tactic, or Rate-Based Funding, then map a KPI definition to it to store the KPI's value.
products:
  - Consumer Goods
release: "264"
---
# Create a Field to Store a KPI Value

Create a custom number field on an object such as Advanced Promotion, Tactic, or Rate-Based Funding, then map a KPI definition to it to store the KPI's value.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53442e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53442e66 ">To create a field to store KPI value:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53442e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Store a KPI value in a promotion or a tactic object field. To store a KPI value in a new field, create a field for the relevant object, such as Advanced Promotion, Tactic, or Rate-Based Funding.

After you create a field, map a KPI definition to the new field.

1. From the object management settings for Advanced Promotion, go to Fields & Relationships.
2. Click **New**.
3. For data type, select **Number**, and then click **Next**.
4. Enter a field name and description.
5. Define the allowed length and decimal places for the KPI.
6. Click **Next**.
7. Confirm that Visible is selected only for these profiles:
    - CGCloud\_User\_Profile\_Standard
    - CGCloud Admin
8. Save your changes.