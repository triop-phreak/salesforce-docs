---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268851ada5839c733cc080c3c6150020afbca04d954e34febd433790d8ebac37
title: Manage Assessments with the Assessment Component for Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_complete_an_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_complete_an_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df21457a0bd080a2f75d55461b73a00af356f203e712199ec4a6199efe3ce82f
description: Use the Assessment Finder in the Assessments Lightning web component to take the assessments or send specific assessments to users. Streamline assessment management and response tracking by using the Lightning web component in your Experience Cloud site. Provide a consolidated view of all assessments to your users, making it easier to track their progress.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Assessments with the Assessment Component for Discovery Framework

Use the Assessment Finder in the Assessments Lightning web component to take the assessments or send specific assessments to users. Streamline assessment management and response tracking by using the Lightning web component in your Experience Cloud site. Provide a consolidated view of all assessments to your users, making it easier to track their progress.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1951e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1951e63 ">To manage assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1951e63 ">
              <p>Read and Edit permission on Discovery Framework objects</p>
              <p>Discovery Framework Platform User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Set up the [experience cloud site access](https://help.salesforce.com/s/articleView?id=ind.digital_experience_guest_users_discovery_framework_access.htm&language=en_US) to enable guest users access to Discovery Framework objects and components. [Configure external user assessments](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_configure_external_user_assessments.htm&language=en_US) to send assessment notifications.

The Assessment component shows all the available assessments and assessment envelopes in the Assessment Finder tab. From the Assessment Finder, support reps can send multiple assessments to contacts via email. If the contacts are registered Experience Cloud users, they can also access these assessments through the assessment component on the Experience Portal.

An assessment envelope holds assessments specific to a user. For example, you can create an envelope that includes assessments for a specific users, such as a loan applicant or a learner. You can find and start assessments or assessment envelopes from the Assessment Finder tab, and use filters and sort buttons to locate specific assessments.

![Assessment Components Lightning web component showing the Assessment Finder tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/df_assessment_library.png)

1. Find assessments on a record page or an app home page.
2. To see all the available assessments, click the **Assessment Finder** tab.
3. Use the filter and sort buttons to narrow down the assessments.
4. Support reps can start or resume assessments on behalf of the end user.
5. Ask the questions on the assessment and record the answers. Click **Submit** when complete.
    
    If some assessment questions are prefilled with data from previously submitted responses, verify the information. After you submit an assessment or save it as draft, it will appear on the **Assessments** tab. To view a completed assessment, click the ![Actions Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/actions_button.png) and then select **View**.
6. To share the assessments with users, select the recipient, and set the expiration date and click **Send**.
    
    The recipient can be a registered Experience Cloud user, or an unauthenticated guest user. Users receive an email with the link to complete the assessment. Use the assessment component in the Experience Cloud site, enabling authenticated users to access the assessments. You can also configure the email template to send the assessments.

In the assessments tab of the Assessments Lightning web component, you can view all assessments related to the record in one place. View responses for each assessment and complete any assessments that are saved as drafts. You can further filter available assessments based on whether they’re:

- Not Started: awaiting a response
- In Progress: Respondent has paused and saved the assessment as a draft
- Completed: Respondent has submitted the assessment
- Expired: not submitted before the expiration date

![Assessments Lightning web component showing the status of assessments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/df_assessments_tab.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)

Note The status of assessments and assessment envelope items in the Discovery Framework are marked as In Progress if no status is provided. To mark an assessment as Completed, in the Omniscript Designer, select Save-Response remote action element, add a key-value pair to set the Assessment.AssessmentStatus to Completed. This provides control over the assessment status, ensuring the status accurately reflects the current state of the assessment. Similarly, you can assign a different name for the assessment by configuring the remote action for Assessment.name.

When you view the responses, the Assessment component triggers the Omniscript and populates the responses. However, if the assessment was submitted using an inactive version, the Assessment component won't display the responses.