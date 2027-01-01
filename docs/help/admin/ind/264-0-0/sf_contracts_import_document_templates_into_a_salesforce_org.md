---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4705b14306c315125d8e6aec8231edcba51e16c731fdf3581d0cd7ee11e7e75d
title: Import Document Templates into a Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_import_document_templates_into_a_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_import_document_templates_into_a_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a81eca357cfad21cd61bffe93edf5064ade26c66db047882e120e022679b8dff
description: To import document templates into the target org, install the managed package that contains the document templates from the source org.
products:
  - Salesforce Document Generation
release: "264"
---
# Import Document Templates into a Salesforce Org

To import document templates into the target org, install the managed package that contains the document templates from the source org.

You must have the managed package installation URL from the source org.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18685e54">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18685e56">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d18685e54 ">To export and import templates:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d18685e56 ">
              <p style="margin-bottom:0;">DocGen Designer permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Log in to the Salesforce org where you want to install the package.
2. In the browser, enter the managed package installation URL.
3. Click **Install for All Users**, and then click **Install**.
    
    All document templates in the managed package are available in the target org. You can activate the imported templates and start using them.