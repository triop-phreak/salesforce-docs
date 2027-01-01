---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 914481db5bc81f557e31ac5b512a17580c9f96f2554a60783d24070207ec995a
title: Add a Salesforce Template Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_template_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_template_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129e95efcbc60ad94ae1f2e35a49019e174f604ffe671fafaef5b691ca156625
description: As you set up your templates, use Template Related Lists. When a user creates a document from your embedded template, the Salesforce template related lists automatically populate with the record’s data and continue to stay up to date. Configure the Salesforce List live app in Quip to auto-populate with a list of Opportunities related to an Account.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add a Salesforce Template Related List

As you set up your templates, use Template Related Lists. When a user creates a document from your embedded template, the Salesforce template related lists automatically populate with the record’s data and continue to stay up to date. Configure the Salesforce List live app in Quip to auto-populate with a list of Opportunities related to an Account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18168e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e52 ">To configure the Salesforce List live app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_important.png)

Important Salesforce Template Related Lists are available only in templates. To use template related lists, [mark the document as a template](https://help.salesforce.com/s/articleView?id=xcloud.quip_mark_as_template.htm&release=264.0.0&type=5 "To differentiate documents that your team uses as templates, mark your documents as templates in Quip. See what documents are embedded in Salesforce based on the object, convert your embedded documents to templates, and access them from the Template Library in Quip.") and make sure that the template is unlocked.

1. In a document, enter @Salesforce List.
2. Select **Template Related List**.
    
    ![Template Related List selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_template_related_list_insert.png)
3. Select the object of the record your template is embedded in and then its related list type. For example, to set up an Opportunities list view for an Account object, select **Account** as the Object and **Opportunities** as the related list type. Click **OK**.
    
    ![Account related list types shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_related_list_type.png)
4. If you don’t see the related list, select **Manual Mode** and enter the information manually.
    
    ![Manual Mode icon highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_template_related_list_manual_mode_icon.png)
    
    1. To dynamically update the Salesforce List live app based on a record type, enter the Record ID with [mail merge syntax](https://help.salesforce.com/s/articleView?id=xcloud.quip_mail_merge.htm&release=264.0.0&type=5 "Templates save time copying and pasting, standardize your business practices, and help you get the most out of your Salesforce data. To auto-fill your embedded templates with data from a Salesforce record, you can use Salesforce Template Data Mentions or mail merge syntax.").
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
        
        Tip Mail merge syntax is case-sensitive. To auto-populate the Opportunity’s Account Id using mail merge syntax, enter \[\[Opportunity.Account.Id\]\] and not \[\[Opportunity.Account.ID\]\].
        
        ![Manual Mode fields highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_template_related_list_manual_mode.png)
    2. To set up the Salesforce List live app for a list related to the previously selected object, enter the related list’s API name. To make sure that the related list type is supported in your org, check its [supported objects](https://help.salesforce.com/s/articleView?id=xcloud.quip_list_view_objects.htm&release=264.0.0&type=5 "To add live list views to your documents, check which objects, values, and fields are supported for your Salesforce org.").
    3. Enter the number of rows to show in your related list view.
    4. To return to List Mode, click **![List Mode icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_list_mode_icon.png).**
5. Select which column to show and populate with Salesforce record data.
    
    ![Select columns to show on related list window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_related_list_show_columns.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip You can select which columns to show only for related lists added via List Mode and not Manual Mode.
6. Click **OK**. After the template related list is set up, the columns appear but their values are blank.
    
    ![Empty state for Template Related List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_template_relate_list_empty_state.png)
7. After you finish configuring your template, add it to the Quip Document component.