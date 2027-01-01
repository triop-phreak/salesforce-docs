---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97adff3920a3feea37b9837c7564bb0c09754416dc1a1a6405cd508930555829
title: Set Up Knowledge Feedback in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_feedback_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_feedback_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f68677698de2d0c443909b193a980c4e612c45248d40e8915f08ee29b30ba1f
description: Enable the Knowledge Feedback feature in Setup so users can provide feedback and suggestions on your knowledge articles.
products:
  - Service Cloud
release: "264"
---
# Set Up Knowledge Feedback in Lightning Experience

Enable the Knowledge Feedback feature in Setup so users can provide feedback and suggestions on your knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50125e60">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">To view Enhanced Knowledge Settings in Setup:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">Knowledge User license</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">To set up Salesforce Knowledge, create article types and article actions, and
                modify category groups assignments:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">
                <p>Customize Application </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">To enable Surveys:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">System Administrator profile</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">To change picklists:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50125e60 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

This information applies to [Aura sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US). Before you set up Knowledge Feedback, complete these setup tasks.

- [Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&language=en_US).
- [Enable Surveys and Configure Survey Settings](https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important After you turn on Knowledge Feedback, you can’t turn it off. We recommend testing this feature in your Sandbox org first. Then, turn it on in your org.

1. From Setup, in the Quick Find box, enter Enhanced Knowledge Settings, and then select **Enhanced Knowledge Settings**.
2. In the Article Feedback Settings section, turn on **Feedback for Knowledge Articles**.
    
    ![The Enhanced Knowledge Settings page showing the Feedback for Knowledge Articles setting in the Article Feedback Settings section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_feedback_setting.png)
    
    A default Knowledge Article Feedback survey form and a Knowledge Article Feedback object are created to capture knowledge feedback. You can keep the default survey form or customize it to suit your business needs. Knowledge Feedback doesn’t support matrix and attachment questions. Make sure you don’t include them in the Article Feedback survey form.
3. Add article feedback components to the Lightning Knowledge Record page.
    1. From the App Launcher, find and select **Knowledge** and then open the Knowledge article for which you want to add article feedback components.
    2. Go to Setup and click **Edit Page**.
    3. In the Lightning App Builder, go to the Components tab, search for these components, and drag them to where you want them to appear on the page.
        
        - Article Feedback Submission: to submit feedback from the article page.
        - Article Feedback Responses: to view feedback responses.
    4. Save the page.
    5. Activate the Lightning Knowledge Record page, if applicable.

Make sure that you’ve set Read and Create access to the Knowledge Article Feedback object for your users profile. With Read and Create access, your users can submit feedback on the Knowledge article page. After they submit feedback, a feedback record gets created in the Knowledge Article Feedback object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you’ve granted View All Records permission on the Knowledge Article Feedback object, make sure that you’ve set the organization-wide default for the User object to Public Read Only in Sharing Settings in Setup. When User sharing is set to Private, non-admin users can’t view the feedback responses.

## Manage Picklists for Knowledge Article Feedback Object

You can add, remove, and edit values for picklist fields in the Knowledge Article Feedback object to align with your business needs.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Knowledge Article Feedback** object.
3. Click **Fields & Relationships**, and then click the name of the picklist field to update.
4. In the field\_name Picklist Values section, add new values, edit, or delete existing ones.
5. Click **Save**.

#### See Also

- [_Salesforce Help_: Set Up Knowledge Feedback in Experience Cloud](https://help.salesforce.com/s/articleView?id=service.knowledge_feedback_setup_in_experience_cloud.htm&release=264.0.0&type=5 "To set up Knowledge Feedback in Experience Cloud for your customer community, first build a Experience Cloud site.")
- [_Salesforce Help:_ Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&language=en_US)
- [_Salesforce Help_: Create and Customize Surveys](https://help.salesforce.com/s/articleView?id=xcloud.concept_create_surveys_overview.htm&language=en_US)
- [_Salesforce Help_: Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)