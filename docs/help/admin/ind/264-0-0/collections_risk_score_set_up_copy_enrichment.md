---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03d27b73c4487091cead6bae158d1c3b1395254924164bb4b8bd54367f3c27ca
title: Create a Copy Field Enrichment to Copy Risk Score from Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_set_up_copy_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_set_up_copy_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef253a68437517a14cabb092be0857438c40ed76680f50ddf5ea65841b3509c1
description: To copy risk score data from the Collection Plan Data Model Object to the risk score field in the Collection Plan Salesforce object, create a Copy Field Enrichment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Copy Field Enrichment to Copy Risk Score from Data Model Object

To copy risk score data from the Collection Plan Data Model Object to the risk score field in the Collection Plan Salesforce object, create a Copy Field Enrichment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3007e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3007e68 ">To view enrichments in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3007e68 ">View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3007e68 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3007e68 ">
              <p>Customize Application AND Data Cloud User AND Write Access to Data Action AND Write
                Access to Data Space Definition</p>
              <p style="margin-bottom:0;">If you enabled enhanced security data spaces, you also need the permission Customize Data
                Actions on the Dataspace Scope.</p>
            </td>

          </tr>
        </tbody>
      </table>

[Create a Data 360 Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_copy_field_enrichment.htm&language=en_US) to copy risk score from Collection Plan Data Model Object to risk score field of the Collection Plan object in your org. When creating a copy field enrichment, make sure that you select these options:

- Data Space: The custom data space that you created earlier.
- Data 360 Object: Specify the name of the Data 360 object that is created at run time during the Tableau Next app installation. This object is named in the format: <AppName> Risk Score. For example, if you have named the app as Collections, the Data Model Object name is Collections RiskScore.
- Target Object: Collection Plan
- Data 360 Copy Field: Risk Score

Make sure that you start the sync operation after you create the copy field enrichment for collection risk score data.

#### See Also

- [_Salesforce Help:_ Enrichment Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_troubleshooting.htm&language=en_US)