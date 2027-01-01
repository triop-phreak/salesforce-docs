---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc247a946c7b884cc92bf79b88bc08f17d9fddf769a25e2ab9bee2552f8a5a88
title: Share Assessment Records with Quality Analysts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_share_assessment_records_with_quality_analysts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_share_assessment_records_with_quality_analysts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20291f4a41b9cb6831242d6b623592c62203873752a48600cdee68e2a5b1f57e
description: Configure sharing rules and organization-wide defaults to grant quality analysts read and write access to interaction assessment records.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Share Assessment Records with Quality Analysts

Configure sharing rules and organization-wide defaults to grant quality analysts read and write access to interaction assessment records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">Supported Editions for Workforce Engagement Management</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107615e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107615e60 ">To manage data sharing structures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107615e60 ">Quality Manager</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the **Quick Find box**, enter Sharing Settings.
2. Create a sharing rule under **Assessment Sharing Rules** to share records with a Public Group or Role of Quality Analysts. Provide these details, using Voice Call as an example:
    
    - Rule Name Label: AssessmentNewRule
    - Rule Name: CallSharingNewRule
    - Rule Type: **Based on record owner**
    - Select records to be shared: Voice call owned by owners: Roles, APAC\_REP\_ROLE
    - Select the users to share with: Share with: Roles, APAC\_QA\_ROLE (This is the role associated with the quality analyst for the rep team)
    - Select the level of access for the users: Access level: Read/Write Only
3. Save your settings.
4. Repeat the previous steps for Messaging Session or Case.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note Set Org-wide sharing default for AssessmentQuestionResponse, Default Internal Access, and Default External Access as Controlled by Parent.