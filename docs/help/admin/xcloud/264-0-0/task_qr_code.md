---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a33884375e4665276db0759e77a728982e3365175498fee3f486c953b1e5ba
title: Share a QR Code that Contains a Survey Invitation Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_qr_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_qr_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87703cd9f0383e7f4b40d3c7008684101f5a0b7a5d1b50e7e3559c2843fe1904
description: Download a QR code that contains a survey and share it with participants in printed marketing materials or for easy access from mobile devices.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Share a QR Code that Contains a Survey Invitation Link

Download a QR code that contains a survey and share it with participants in printed marketing materials or for easy access from mobile devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12059e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e73 ">To download a QR code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, click **Send** and then click **Get Invitation**.
2. Select whether you want a survey link for participants inside or outside your company.
3. Configure the invitation link settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12059e144">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12059e147">Valid Participants</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12059e150">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e144 ">Auto-Expires</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e147 ">
                  <ul>
                    <li>Participants in your company</li>

                    <li>Participants outside your company</li>

                  </ul>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e150 ">Participants can’t take the survey after the specified date because the survey
                  expires on that date. For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&amp;release=264.0.0&amp;type=5" title="Add, change, or remove an expiration date for an invitation at any point during its lifecycle.">Set an Expiration Date for Your Survey
                    Invitation</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e144 ">Anonymize responses</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e147 ">
                  <ul>
                    <li>Participants in your company</li>

                    <li>Participants outside your company</li>

                  </ul>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e150 ">Participants can take the survey without revealing their name or other identifying
                  information. Participants can submit their response multiple times.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e144 ">Let participants see their responses</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e147 ">Participants in your company</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e150 ">Participants with Salesforce accounts in your org can access their response record
                  in Salesforce after completing the survey.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e144 ">Don’t require authentication</td>

                <td data-label="Valid Participants" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e147 ">Participants outside your company</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12059e150 ">Participants can take the survey without logging in to Salesforce or an Experience
                  Cloud site.</td>

              </tr>
            </tbody>
          </table>
4. Click **Download QR Code**.
    
    For anonymous surveys, the survey invitation record contained by the QR code isn't associated with the lead, contact, person account, or user record that’s related to the participant.

Share the QR code with participants via a channel of your choice.