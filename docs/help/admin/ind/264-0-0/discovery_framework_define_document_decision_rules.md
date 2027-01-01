---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f32795f7b42a0f6e52b2602c7908444dc8d69dab78214cf85c0563075d63a0a
title: Define Business Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_define_document_decision_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_define_document_decision_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58dcbecec0c0e83ea6a9cbd165a91814de34c3a0d85b903f1f6f0b5bbeb6c58f
description: Use the Document Decision Requirement object to specify the criteria that the Document Matrix element uses to determine which documents the respondent must upload for an assessment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Business Rules

Use the Document Decision Requirement object to specify the criteria that the Document Matrix element uses to determine which documents the respondent must upload for an assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3721e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3721e60 ">To define decision rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3721e60 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                  permissions information</a>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Document Decision Requirements**.
2. From the Document Decision Requirements list view, click **New**.
3. Enter a name.
4. To provide help text for users when uploading documents, enter help text.
    
    The help text appears on the assessment form for users when they’re uploading documents.
5. To create a decision rule that uses document category as a decision criteria:
    
    1. From the Document Reference Object dropdown list, select **Document Category**.
    2. Search and select the document category.
    
    For example, when uploading documents, users can select a document category and then select a document type that’s associated with the document category.
6. To create a decision rule that uses document type as a decision criteria:
    
    1. From the Document Reference Object dropdown list, select **Document Type**.
    2. Search and select the document type.
    
    Document types can include driving licenses, student ID cards, and other types of identification.
7. To indicate to the user whether a document upload for a document category or document type is required, select **Is Upload Required**.
    
    If you select **Is Upload Required**, the Document Matrix component shows an asterisk next to a document upload field. However, the component doesn’t check if the user has uploaded the document. This means that the user could still submit the assessment without uploading the required document.
8. In the Context text field, provide the context for this business rule, if necessary.
    
    Context helps classify the document decision requirement records based on business rules. For example, Address Update, Phone or Email Update, and so on.
9. Save your changes.

Create additional document decision requirement records for other business rules.