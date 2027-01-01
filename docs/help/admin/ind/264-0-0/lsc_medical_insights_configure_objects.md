---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130195661fd9b765910b0dbb70a5635afae247b107fb642dc0efc84f0c7acc78
title: Configure Page Layouts for Medical Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee8652fb34c6744c4c18f94afda5c3840cae7334a6ada7299c9db8e4b7369d2
description: Configure Medical Insight and Medical Insight Accounts objects by customizing the record page layout and creating required field sets. This customization makes sure that users see relevant medical insights data on Account and Visit records.
products:
  - Life Sciences
release: "264"
---
# Configure Page Layouts for Medical Insights

Configure Medical Insight and Medical Insight Accounts objects by customizing the record page layout and creating required field sets. This customization makes sure that users see relevant medical insights data on Account and Visit records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195917e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195917e68 ">To configure medical insights objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195917e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager**.
2. In the Quick Find search bar, find and select **Medical Insight**.
3. Control the organization and visibility of related lists by configuring page layouts.
    1. Click **Page Layouts**.
    2. Click **Medical Insight Layout** from the list.
    3. In the layout, click **Related Lists**, and drag these components onto the Related Lists section: Medical Insight Accounts, Medical Insight Products, Child Medical Insights, and Subject Assignments and User Reactions.
    4. Click **Save**.
    5. In the pop-up screen, if you want to overwrite the changes to the page layouts, select **Overwrite users' personal related list customizations with my page layout changes**.
    6. Save your changes.
4. Create field sets linking visits and medical insights.
    
    See [create a field set](https://help.salesforce.com/s/articleView?language=en_US&id=platform.fields_editing_field_sets.htm&type=5).
    
    1. Click **Field Sets**, and then click **New**.
    2. Enter the label as **VisitInsightsRLFieldSet**.
        
        Field Set name is autopopulated.
    3. If necessary, enter a description.
    4. Drag these fields to the Field Set section: **Name**, **Source Type**, and **Content**.
    5. Save your changes.
5. Similarly, create a field set for the medical insight account object by updating this information.
    
    1. Enter the label as AccountInsightsRLFieldSet.
    2. Drag these fields to the Field Set section: **Name**, **Medical Insight**, and **Reason Type**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Use the reason type field in the medical insight account object to explain why each account is linked to an insight, such as Primary Stakeholder or Decision Maker. This field is especially useful when multiple accounts are associated with a single insight.
    
    After these field sets are created, you can reference them by adding the Related List - Life Sciences component to the Account and Visit Lightning record pages. Make sure to generate a metadata cache.

#### See Also

- [_Salesforce Help:_ Generate a Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US)