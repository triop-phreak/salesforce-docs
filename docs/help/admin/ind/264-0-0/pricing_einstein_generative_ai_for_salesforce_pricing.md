---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4077149ed3c979a0efa9f79718b54abd913cbd56f0445c6190bd132403134943
title: Automate Context Tag Mapping with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_einstein_generative_ai_for_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_einstein_generative_ai_for_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbbd4b1f8c6307371bff833bc3cecbe1412e6497aaac41576aa2825772749efc
description: Map context tags with ease and greater accuracy by embedding Einstein generative AI in your pricing elements.
products:
  - Revenue Cloud
release: "264"
---
# Automate Context Tag Mapping with Einstein Generative AI

Map context tags with ease and greater accuracy by embedding Einstein generative AI in your pricing elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75132e80">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75132e80 ">To enable Einstein generative AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75132e80 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Optimizing the pricing application setup, especially configuring a pricing procedure, requires a deep understanding of context variables and their tag mapping. Incorrect tags in an element can lead to incorrect pricing calculations. If certain pricing calculations depend on the pricing output from the previous element, incorrect tag mapping can lead to flawed pricing calculations and disrupt business flows.

To help avoid these errors and speed up context tag mapping, Einstein Generate AI can suggest context tags along with confidence scores. You can review and approve the suggestions before they're deployed into your context definitions.

- **[Set Up Einstein Generative AI for Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_einstein_generative_ai_for_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Enable Einstein generative AI and give users the required permissions to access the generative AI capabilities.
- **[Update Context Tags to Pricing Elements with Einstein AI](https://help.salesforce.com/s/articleView?id=ind.pricing_add_context_tags_automatically_to_your_pricing_elements.htm&release=264.0.0&type=5)**  
    On a pricing element, get gen AI to suggest and map variables to context tags.