---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c7ea397e93fe8cbe0921a090c09b8dc95a4837642184f0e41bfb8f84c3d4ce5
title: Archive Storage Analyzer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_archive_storage_analyzer.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_storage_analyzer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bad0629145b5b9267def9122e306f110d6d7e3043da1d30de22beee9114a15b
description: Analyze data and file storage consumption in your org to identify archiving opportunities and create policies directly from the analysis workflow.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive Storage Analyzer

Analyze data and file storage consumption in your org to identify archiving opportunities and create policies directly from the analysis workflow.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

Use Storage Analyzer to identify which objects consume the most storage space and create targeted archive policies based on the analysis. This visual dashboard helps you prioritize archiving efforts by showing storage trends and usage patterns.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74223e48">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e48 ">To use Storage Analyzer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e48 ">Archive Analyzer</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important The Archive Analyzer permission set grants the ability to create, edit, and delete archive policies from the Storage Analyzer workflow.

The Storage Analyzer dashboard shows the following information.

- Total consumption for data and file storage
- Top five objects by record count in descending order
- Quarterly storage usage history

To access the Storage Analyzer dashboard:

1. At the top-right of the Home Page, click **Storage Analyzer**.
    
    For first-time users, the Storage Analyzer is empty.
2. To see your org analysis, click **Analyze**.
    
    A confirmation message appears.
3. Select the object that you want to analyze.
    
    The dashboard shows a quarterly analysis of the selected object.
4. To continue with the policy wizard, click **Next**.
    
    The analysis chart shows the last modified date.
    
    Green bars show data that meets the policy criteria and is scheduled for archiving.
    
    Blue bars, or purple for files, show data that doesn't meet the criteria and remains in Salesforce.
5. Enter a policy name.
6. To turn on an active running policy, change **Set Policy** value to `Active`.
7. Enter the number of years or quarters to view.
8. Select **Date Category**.
9. To add second- and third-layer filters for specific objects, such as Case, EmailMessage, Lead, Opportunity, Task, and so on, click **+Add Condition**.
10. Select whether to include ContentDocuments.
    
    If you include ContentDocuments, a warning appears.
11. To continue, click **Accept**.
    
    The Policy Summary appears.
12. To change a parameter, click **Advanced**.
13. Review the summary.
14. Click **Save & Close**.

The policy is saved and appears in the Policies list. If you set the policy to Active, Archive automatically runs the policy based on the configured schedule.