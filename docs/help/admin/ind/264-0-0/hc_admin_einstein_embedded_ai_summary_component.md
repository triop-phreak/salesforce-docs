---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c7637f077914978739efc6e40500903e87c14310b886bd4fd90abf9299d808
title: Configure the Einstein Summary Component for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_einstein_embedded_ai_summary_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai_summary_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70568c34b55ec5ffad7e6c6a61ea0e6b04a3d3bef1d165691e9d9212940b15e5
description: Add the Einstein Summary component to the person account and contact record pages so that your users can start creating summaries of patient and provider information. You can choose which prompt templates appear in the component.
products:
  - Health
release: "264"
---
# Configure the Einstein Summary Component for Health Cloud

Add the Einstein Summary component to the person account and contact record pages so that your users can start creating summaries of patient and provider information. You can choose which prompt templates appear in the component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184434e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184434e68 ">To configure the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184434e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the Person Account record page, select **Edit Page** from the Setup menu.
    
    The Lightning App Builder appears.
2. Place the Einstein Summary component on your record page layout.
3. Select the component you placed on your record page layout to bring up its properties.
4. In the Prompt Template Type field, click **Select** and choose **Record Summary** and **Flex**.
5. In the Prompt Template Name field, click **Select** and choose these templates:
    - Summarize Patient History
    - Summarize Patient Medications
    - Summarize Provider Information
    - Draft Patient Precall Summary
    - Draft Patient Assessment Email
6. Save your configuration and activate your page.
7. Repeat these steps for the Contact record page. Select only **Summarize Provider Information** as the prompt template. The other prompt templates aren’t applicable for a contact record.

Your users can start using the prompt templates to generate summaries.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_einstein_embedded_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)