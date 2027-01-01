---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99a3f2b46e6a324930da45a95b03d22bdbbcf21eeb660d8827cdfbe76ed359f0
title: Send Survey Invitation Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_generate_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_generate_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ee2ff9b3e4dafd2ff0e80f5773069b37145fbfc721a7454ca60601eab684310
description: Generate a survey invitation link, configure the invitation settings to control your survey's security, and send the invitation to participants.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Survey Invitation Links

Generate a survey invitation link, configure the invitation settings to control your survey's security, and send the invitation to participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22984e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e73 ">To generate an invitation link:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Make sure that you give Read permission on the Contact object to participants who access the survey from an Experience Cloud site.

1. In the Survey Builder, click **Send**, and then click **Get Invitation**.
2. Select whether you want to send your survey to participants inside or outside your company.
3. Configure the settings for the survey invitation.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22984e144">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22984e147">Valid Participants</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22984e150">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e144 ">Auto-Expires</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e147 ">
                  <ul>
                    <li>Participants in your company</li>

                    <li>Participants outside your company</li>

                  </ul>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e150 ">Participants can’t take the survey after the specified date because the survey
                  expires on that date. For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&amp;release=264.0.0&amp;type=5" title="Add, change, or remove an expiration date for an invitation at any point during its lifecycle.">Set an Expiration Date for Your Survey
                    Invitation</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e144 ">Anonymize responses</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e147 ">
                  <ul>
                    <li>Participants in your company</li>

                    <li>Participants outside your company</li>

                  </ul>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e150 ">Participants can take the survey without revealing their name or other identifying
                  information. Participants can submit their response multiple times.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e144 ">Let participants see their responses</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e147 ">Participants in your company</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e150 ">Participants with Salesforce accounts in your org can access their response record
                  in Salesforce after completing the survey.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e144 ">Don’t require authentication</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e147 ">Participants outside your company</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22984e150 ">Participants can take the survey without logging in to Salesforce or an Experience
                  Cloud site.</td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Participants in your company can respond only a single time to surveys that aren’t anonymous.
4. Copy the survey link, and send it to your participants.
    
    For anonymous surveys, the invitation record isn't associated with the lead, contact, person account, or user account related to the participant record.