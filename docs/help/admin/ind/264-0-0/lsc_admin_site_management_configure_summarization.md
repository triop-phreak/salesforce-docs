---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a02eec1532c6f81adc9ce63298bfe4cb6bcb207fadedf0176e8200542655eb
title: Configure Site and Investigator Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_configure_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 338e660f4605b301be09bcfdd04483926c0759c46826acba331de4a0930bf64e
description: Site and investigator summarization presents all critical information in a concise format, making it easy for users to quickly review key details on their screen. Configure summarization by turning on context definitions and activating prompt templates. Then, add the summarization action to the sites and investigators search results page.
products:
  - Life Sciences
release: "264"
---
# Configure Site and Investigator Summarization

Site and investigator summarization presents all critical information in a concise format, making it easy for users to quickly review key details on their screen. Configure summarization by turning on context definitions and activating prompt templates. Then, add the summarization action to the sites and investigators search results page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113230e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e66 ">To configure site and investigator summarization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e66 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Context Service Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Site Management Summarization</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Configure Site Investigator Summarization, turn on site investigator summarization.
2. Click **Go to Setup** next to Turn On Context Definitions.
3. In the Context Service Settings page, turn on Context Definitions.
4. Click **Go to Setup** next to Activate Prompt Templates for Summarization.
5. In the Prompt Builder, activate the Summarize Site or Investigator prompt template.
6. In the Site Management guided setup, under Configure Site Investigator Summarization, click **Go to Setup** next to Add Summarization Action to Search Results Page.
7. In the Criteria-Based Search and Filter setup page, activate Criteria-Based Search and Filter.
8. Create an action for summarizing site information.
    1. Click Action Configuration, and click **New**.
    2. Select Summarize Site as the name.
    3. Select **Inline** as the action scope.
    4. Select **LightningWebComponent** as the action type.
    5. Select **Summarize Site** as the action reference.
    6. If necessary, add a description for the action and specify whether the action is intended for Agentforce.
    7. Save your changes.
9. Similarly, create an action for summarizing investigator information with Summarize Investigator as the name and the action reference.

#### See Also

- [_Salesforce Help_: Set Up Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_set_up.htm&language=en_US)