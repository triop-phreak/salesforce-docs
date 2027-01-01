---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2942e19f2a5c365804e81cdf91e7c20e08022d739bf1c101cc991b579e6ffc24
title: Configure Information Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_configure_information_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_information_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f238528b6d54c843ed0834bfcb3c86e48528daafc58751353bfc3db695a6a3b
description: Use Information Library to collect and organize Environmental, Social, and Governance information into a single source and use it across multiple reports and disclosures.
products:
  - Net Zero
release: "264"
---
# Configure Information Library

Use Information Library to collect and organize Environmental, Social, and Governance information into a single source and use it across multiple reports and disclosures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the <span>Net Zero Cloud</span> Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8173e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8173e76 ">To enable Information Library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8173e76 ">
              <p>Manage Materiality Assessment</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Information Library</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To collect and organize content in Information Library, in the Disclosure and Compliance Hub settings, [turn on Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&type=5&language=en_US).
2. To manage the Information Library with Einstein generative AI, [turn on Einstein for Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_for_dch.htm&type=5&language=en_US).
3. To create a Standard User Profile, [create a Disclosure and Compliance Hub profile](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_disclosure_and_compliance_hub_profiles.htm&type=5&language=en_US).
4. To create or update users that can use Information Library, assign the Disclosure and Compliance Hub profile to the user. Then assign the appropriate permission sets.
    
    See [Give Users Access to the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_access_to_disclosure_and_compliance_hub.htm&language=en_US).
5. To create and edit materiality topics, [turn on Manage Materiality Assessments](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US).
6. To store the generated Information Library documents in a single location. See Configure External Document Storage for Information Library in [Integrate Microsoft 365 Azure with Salesforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&language=en_US).
7. To connect Information Library to Word for collaboration, set up the Salesforce Disclosure and Compliance Hub add-in for Microsoft 365 Word.
    
    See [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&type=5&language=en_US).
8. If necessary, to apply interest tags to your Information Library content, [set up interest tags](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_interest_tags_to_tag_your_disclosure_questions_and_responses.htm&type=5&language=en_US).
9. If necessary, to automate how records are approved, [set up the approval process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&type=5&language=en_US).

- **[Enable Einstein for Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_for_dch.htm&release=264.0.0&type=5)**  
    Use Einstein generative AI to collect, organize, and improve the overall efficiency of your Information Library. You make data-driven decisions and streamline your workflows, ensuring that your environmental, social, and governance (ESG) information is always up-to-date and easily accessible.