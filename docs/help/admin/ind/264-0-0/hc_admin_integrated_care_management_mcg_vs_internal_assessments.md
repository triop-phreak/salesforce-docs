---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f9991b4df3cc1874fcccbc1c53ca359b74fea71cc3882e7148819ee6328029
title: Compare MCG Assessments with Internal Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_mcg_vs_internal_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_vs_internal_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f77b2928552785f01bf7dca639c7e6226dedb17e05178cf99228cafe1682d54b
description: MCG assessments evaluate patients and create care plans following industry standard guidelines published by MCG. Internal assessments - Discovery Framework-based assessments configured in Salesforce - recommend care plan components using a response recommendations decision table. While both assessment types create care plans based on patient responses, they vary in functionality.
products:
  - Health
release: "264"
---
# Compare MCG Assessments with Internal Assessments

MCG assessments evaluate patients and create care plans following industry standard guidelines published by MCG. Internal assessments - Discovery Framework-based assessments configured in Salesforce - recommend care plan components using a response recommendations decision table. While both assessment types create care plans based on patient responses, they vary in functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Here’s a comparison between MCG assessments and internal assessments.

  
| Feature | MCG Assessments | Internal Assessments |
| --- | --- | --- |
| **Assessment History** | Yes, without score | Yes, with score |
| **Assessment selection when creating care plans** | Multi-select | No multi-select |
| **Author Assessment** | Yes. Users can author or modify content using the Content Authoring Tool (CAT) provided by MCG. | Yes |
| **Platform** | Omniscript and Lightning Web Component | Discovery Framework |
| **Save for later** | No | Yes |
| **View completed assessment** | Yes | Yes |
| **Available on app home page** | No | Yes |
| **Available on contact record page** | No | Yes |
| **Available on account record page** | Yes | Yes |
| **Available on case record page** | Yes | Yes |
| **Available on clinical service request record page** | Yes | Yes |