---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 713e6c5cd03979cb2756d59f9cc456a1306231082b97929896b752bcf93d375c
title: Summarize Provider Information with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_einstein_summarize_provider_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_einstein_summarize_provider_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47740f17e213e3af6654c3c150a28355762188853dc9ec1a1409d2837b957601
description: As a payer or a provider, streamline the management of provider networks and relationships by using the built-in Summarize Provider Information prompt template on the provider record page. This AI-powered summarization process scans through a massive volume of provider data and creates a rich-text summary of a provider covering education, professional experience, accreditation, accepted insurance, practicing facilities, and more. Get critical provider information in a concise and accessible format while reducing the burden of information overload and achieving more efficient daily operations.
products:
  - Health
release: "264"
---
# Summarize Provider Information with Einstein

As a payer or a provider, streamline the management of provider networks and relationships by using the built-in Summarize Provider Information prompt template on the provider record page. This AI-powered summarization process scans through a massive volume of provider data and creates a rich-text summary of a provider covering education, professional experience, accreditation, accepted insurance, practicing facilities, and more. Get critical provider information in a concise and accessible format while reducing the burden of information overload and achieving more efficient daily operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113243e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113243e68 ">To summarize provider information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113243e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein for Service Innovations permission set </p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using the generated summary, review the output for accuracy and safety. You assume responsibility for the output when creating the summary.

1. Go to the provider’s record page.
    
    Depending on your org’s configuration, go to either the provider’s Account page or Contact page.
2. In the Einstein Summary section, click **Got It**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You see the **Got It** button only the first time you access the Einstein Summary section.
3. Select **Summarize Provider Information** and click **Generate**.
    
    Einstein analyzes your request and summarizes the provider information. You see the provider information such as education, professional experience, accreditation, accepted insurance, practicing facilities, certifications, specialties, languages spoken, and any additional Information.
    
    Einstein summarizes the provider information based on the source information available in the provider records. If the relevant source information isn’t available, Einstein skips such details when generating the summary.

Use the Copy button to copy the summarized provider information for further use and reference.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Embedded AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)