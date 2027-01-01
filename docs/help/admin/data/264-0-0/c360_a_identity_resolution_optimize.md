---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f0e1862629a042b3e8636450df7090d921ee54e1d10129ae2e15b9273ba2e5
title: Optimize Identity Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_optimize.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_optimize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc20d104b6ba67d8f9c0434981927e911038a8740520cd7163325ccf7aa86a36
description: Consider these best practices and troubleshooting tips for the data you bring in and send out of Data 360 to get the most of your unified profiles.
products:
  - Data 360
release: "264"
---
# Optimize Identity Resolution

Consider these best practices and troubleshooting tips for the data you bring in and send out of Data 360 to get the most of your unified profiles.

## Review Source Data

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Complete all required mappings for identity resolution before getting started.

Verify that data ingestion and modeling from your source data to Data 360 was successful.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117236e53">Question to Consider</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117236e56">How to Verify</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Question to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e53 ">Did all the data from my data stream make it into <span>Data 360</span>?</td>

            <td data-label="How to Verify" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e56 ">Use the <span class="doc_external_link"><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_troubleshooting_ci_summary_by_source.htm&amp;type=5&amp;language=en_US" target="_blank">Summary by Source Calculated Insight</a></span> to make
              sure it matches your expectations.</td>

          </tr>
          <tr class="">
            <td data-label="Question to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e53 ">Are all my data mappings correct? </td>

            <td data-label="How to Verify" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e56 ">
              <p>Go to <strong class="uicontrol">Data Explorer</strong> to review your Data Lake Objects (DLOs) and
                Data Model Objects (DMOs) for accurate values on key fields.</p>
              <p style="margin-bottom:0;">Review mappings for important objects in <strong class="uicontrol">Data Streams</strong> and check
                for warnings. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Question to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e53 ">Does the Account DMO or Individual DMO have the expected fields and field values? </td>

            <td data-label="How to Verify" class="slds-cell-wrap" style="vertical-align:top;" headers="d117236e56 ">Go to <strong class="uicontrol">Data Explorer</strong> to review the data model object's data.
            </td>

          </tr>
        </tbody>
      </table>

## Review Summary Statistics and Unified Profiles

Verify that summary statistics and unified profiles make sense based on your source data after creating your ruleset.

 
| Question to Consider | How to Verify |
| --- | --- |
| Does the consolidation rate make sense for your data source? | Check the consolidation rate for your ruleset against what you know about how clean your data sources are. You can review the consolidation rate in the Identity Resolution Summary, using the Identity Resolution Tableau Dashboard, or by creating a calculated insight. |
| Do your unified profiles have the expected information? | Use the Profile Explorer or the Identity Resolution Tableau Dashboard to review random unified profiles for accurate values. |

- **[Explore Individual Profile Unification in Tableau](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_tableau_dashboard.htm&release=264.0.0&type=5)**  
    Dig into your unification data visually with the Identity Resolution Tableau accelerator. Pre-configured charts provide at-a-glance information such as how many profiles were ingested from each source and how they contributed to your unified individual profiles.
- **[Evaluate Account Matching in Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_evaluate_account_matching.htm&release=264.0.0&type=5)**  
    Check the effectiveness of your account unification match rules by reviewing Unified Account profiles with Query Editor.
- **[Troubleshoot Identity Resolution Ruleset Processing Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_troubleshooting_ir_errors.htm&release=264.0.0&type=5)**  
    Understand what ruleset processing errors mean and how to resolve them.
- **[Troubleshoot Identity Resolution Results with Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_troubleshooting.htm&release=264.0.0&type=5)**  
    Build calculated insights to investigate the quality of your unified profile data and profile consolidation rates.