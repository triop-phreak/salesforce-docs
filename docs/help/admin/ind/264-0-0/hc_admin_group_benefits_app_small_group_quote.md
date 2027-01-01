---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c27311e8f60c53a39278151394da3c3c574988c5d21357b936f71302bddf5e
title: Configure the Group Benefits Small Group Quoting Omniscript for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_small_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_small_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49954edadcd6befceb41912fb9465568947816c7f7f1a29a4dafa2b634121f2b
description: The Small Group Quoting Omniscript creates a quote for a small group plan. Configure the Omniscript with details about the custom Producer field and the document generation Omniscript. To meet specific business requirements, you can customize the Omniscript.
products:
  - Health
release: "264"
---
# Configure the Group Benefits Small Group Quoting Omniscript for Health Cloud

The Small Group Quoting Omniscript creates a quote for a small group plan. Configure the Omniscript with details about the custom Producer field and the document generation Omniscript. To meet specific business requirements, you can customize the Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105539e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105539e66 ">To edit Omniscripts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105539e66 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

To create quote documents, the Small Group Quoting Omniscript runs a separate Document Generation Omniscript for Group Benefits. Instead of using this Document Generation Omniscript, you can use a custom Omniscript or the server-side document generation Omniscript included with Omnistudio. See [Omnistudio Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_391775.htm&language=en_US).

Before you configure and activate the Small Group Quoting Omniscript, activate the Group Benefits Document Generation Omniscript or whichever Omniscript you use to create quote documents.

1. From the App Launcher, find and select **OmniScripts**.
2. Click **GroupBenefits/SmallGroupQuoting**, and then open the latest version of the Small Group Quoting Omniscript.
3. Click **New Version**.
4. Update the namespace for the Producer field.
    1. Select the SetQuoteValues step.
    2. In the Properties panel, click **Edit Properties As JSON**.
    3. In the additionalFields node, in the “vlocity\_ins\_\_PrimaryProducerId\_\_c": “%BrokerId%” line, replace vlocity\_ins with v\_ins\_fsc.
5. Enter details about the Omniscript that generates a quote document.
    1. Select the ShowQuoteStatus step.
    2. To select the CreateQuoteDocument Navigate action in the step, click **$standardLabel.GroupBenefitsOmniStudioLabels.GenerateQuoteDocument**.
    3. In the Properties panel, enter details about the Omniscript that creates quote documents. To use the Group Benefits Document Generation Omniscript included with Health Cloud, enter these values. If you use a custom Omniscript, enter values specific to your custom Omniscript.
        
         
        | Field | Value |
        | --- | --- |
        | Omniscript Layout | Lightning |
        | Type | GroupBenefits |
        | SubType | DocumentGeneration |
        | Language | Multi-Language |
        | Omniscript Prefill | c\_\_quoteRecordId=%quoteId% |
        | Validation Required | None |
6. Click **Activate Version**.
7. To customize the Omniscript, click New Version, edit Omniscript elements, and activate your customized version.