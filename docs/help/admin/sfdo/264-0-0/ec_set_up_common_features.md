---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5678cd9e2d93a1ad90b60dc8ae748f97a429f23d4ba3249bba93c09bb11da2d5
title: Set Up Common Features That Extend Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_common_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37c8b5ff0eae792cb828d33d8c2d98676853d63221cc90c64a7cf0deda81148b
description: Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.
products:
  - Education
release: "264"
---
# Set Up Common Features That Extend Education Cloud

Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up features: | Education Cloud Full Access |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:80%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150826e112">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150826e115">Steps</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Accounting Subledger</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>Add Accounting Subledger users.</p>
              </li>

              <li>
                <p>Set up data pipelines for Accounting Subledger.</p>
              </li>

              <li>
                <p>Assign Accounting Subledger permission sets. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.asl_setup.htm&amp;language=en_US" target="_blank">Accounting Subledger Setup</a>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Action Launcher</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Action Launcher</kbd>, and then select <strong class="uicontrol">Set Up Action Launcher</strong>.</p>
              </li>

              <li>
                <p>Turn on Action Launcher.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Actionable Relationship Center</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Actionable Relationship Center</kbd>, and then select <strong class="uicontrol">Set Up Actionable Relationship Center</strong>.</p>
              </li>

              <li>
                <p>Turn on Actionable Relationship Center.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Actionable Segmentation</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&amp;language=en_US" target="_blank">Enable Actionable Segmentation</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Care Plans</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Program and Case Management</kbd>, and then select <strong class="uicontrol">Care Plan Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Create and manage care plans</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Case Proceedings</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Program and Case Management</kbd>, and then select <strong class="uicontrol">Case Proceedings Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Create and manage case proceedings</strong>.</p>
              </li>

              <li>
                <p>Add picklist values to the Status field on the Complaint Participant object. See <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_prereqs.htm&amp;language=en_US" target="_blank">Configure Case and Complaint Participants</a>.</p>
              </li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Only required for program management and student success features.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Case Referrals</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Program and Case Management</kbd>, and then select <strong class="uicontrol">Case Referrals Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Create and manage referrals</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Clause Management</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleview?id=ind.sf_contracts_configure_clause_category.htm" target="_blank">Configure Clause Category</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Contacts to Multiple Accounts</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Contacts to Multiple Accounts</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Decision Tables</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Business Rules Engine</kbd>, and then select <strong class="uicontrol">Business Rules Engine Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on Industries Cloud Common Decision Tables Access.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Disclosure and Compliance Hub</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_disclosure_and_compliance_hub.htm&amp;language=en_US" target="_blank">Disclosure and Compliance Hub</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Discovery Framework</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Discovery Framework</kbd>, and then select <strong class="uicontrol">General Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on Discovery Framework.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Document Checklist</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Document Checklist</kbd>, and then select <strong class="uicontrol">Document Checklist Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Checklist Items with Attachments</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Einstein Academic Insights</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>In Setup, find and select <strong class="uicontrol">Set Up Education Cloud</strong>.</p>
              </li>

              <li>
                <p>Under Set Up Einstein for Education Cloud, turn on Einstein Academic Insights.</p>
              </li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> To use Einstein Academic Insights, you must purchase Data Cloud as part of an add-on or as a standalone license. To purchase an add-on license, contact your Salesforce account executive.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Einstein Advising Summary</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Set Up Education Cloud</kbd> and select it.</p>
              </li>

              <li>
                <p>Under Set Up Einstein for Education Cloud, turn on Einstein Advising Summary.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Einstein Generative AI</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Einstein Setup</kbd>, and then select <strong class="uicontrol">Einstein Setup</strong> under Einstein Generative AI.</p>
              </li>

              <li>
                <p>Turn on Einstein.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Group Membership</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Group Membership</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Intelligent Document Reader</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader.htm&amp;language=en_US" target="_blank">Intelligent Document Reader</a>.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Turning on Intelligent Document Reader in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. Contact your Salesforce account executive for more details.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Intelligent Question Generation</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Discovery Framework</kbd>, and then select <strong class="uicontrol">General Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on Intelligent Question Generation.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Interaction Summaries</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&amp;language=en_US" target="_blank">Enable and Configure Interaction Summaries</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Interest Tags</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_interest_tags.htm&amp;language=en_US" target="_blank">Enable Interest Tags</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Marketing Cloud for Education</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleview?id=sfdo.mc_engagement_education.htm" target="_blank">Marketing Cloud for Education</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Omnistudio</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Omnistudio</kbd>, and then select <strong class="uicontrol">Omnistudio Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Omnistudio Metadata</strong>.</p>
              </li>

              <li>
                <p>Turn off <strong class="uicontrol">Managed Package Runtime</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Deploy Custom Lightning Web Components in Standard Runtime</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Outcome Management</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p>See <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_setup.htm&amp;language=en_US" target="_blank">Outcome Management Setup</a>. After you enable Outcome Management, create and assign a permission set to users.</p>
            <ol>
              <li>
                <p>Clone the Education Cloud Full Access permission set.</p>
              </li>

              <li>
                <p>Update the system permissions for the new permission set.</p>
                <ol>
                  <li>
                    <p>From Setup, in the Quick Find box, enter <kbd>Permission Sets</kbd> and select <strong class="uicontrol">Permission Sets</strong>.</p>
                  </li>

                  <li>
                    <p>Click your new Outcome Management permission set.</p>
                  </li>

                  <li>
                    <p>Click <strong class="uicontrol">System Permissions</strong>, and then click <strong class="uicontrol">Edit</strong>.</p>
                  </li>

                  <li>
                    <p>Add permissions: For CRM users, select <strong class="uicontrol">Manage Outcomes</strong> and <strong class="uicontrol">Run Flows</strong>. For Experience Cloud users, select <strong class="uicontrol">Manage Outcomes</strong>.</p>
                  </li>

                  <li>
                    <p>Save your changes.</p>
                  </li>

                </ol>
              </li>

              <li>
                <p>Assign the permission set to users who need Outcome Management. See <a href="https://help.salesforce.com/s/articleView?id=ind.assign_permission_set_to_users.htm&amp;language=en_US" target="_blank">Assign a Permission Set to Users</a>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Program and Benefit Management</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Benefit Management</kbd>, and then select <strong class="uicontrol">Program and Benefit Management Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Create and manage your programs, benefits, and goals</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Allow users to access all benefit assignment and goal assignment records when the user has access to the benefit assignment and goal assignment's parent records</strong>.</p>
              </li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Only required for program management, mentoring, and student success features.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Record Alerts</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Record Alert Settings</kbd>, and then select <strong class="uicontrol">Record Alert Access</strong>.</p>
              </li>

              <li>
                <p>Turn on <strong class="uicontrol">Turn On Record Alert Access</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Salesforce Scheduler for Education Cloud</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_scheduler.htm&amp;release=264.0.0&amp;type=5" title="Before you set up the appointment feature, turn on Salesforce Scheduler for Education Cloud.">Enable Salesforce Scheduler for Education Cloud</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Stage Management</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p><a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&amp;language=en_US" target="_blank">Turn on Stage Management</a>.</p>
              </li>

              <li>
                <p>From Setup, in the Quick Find box, find and select <strong class="uicontrol">Permission Sets</strong>.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">New</strong>.</p>
              </li>

              <li>
                <p>Enter a label for the permission set. Press Tab to automatically fill the API name.</p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Education Cloud - Full Access</strong> as the license and save your changes.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">System Permissions</strong>, and then click <strong class="uicontrol">Edit</strong>.</p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Dynamic Common Orchestrator User</strong> and save your changes.</p>
              </li>

              <li>
                <p>Next to System Permissions, click the Actions menu icon, and then select <strong class="uicontrol">Object Settings</strong>.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Fulfillment Plans</strong>, and then click <strong class="uicontrol">Edit</strong>.</p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Read</strong>, <strong class="uicontrol">Create</strong>, <strong class="uicontrol">Edit</strong>, and <strong class="uicontrol">Delete</strong> as the object permissions.</p>
              </li>

              <li>
                <p>Save your changes.</p>
              </li>

              <li>
                <p>Similarly, assign Read, Create, Edit, and Delete object permissions for Fulfillment Steps, Fulfillment Step Dependencies, Fulfillment Step Sources, and Stage Transition Entries.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Timeline</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Set Up Timeline</kbd>, and then select <strong class="uicontrol">Video Calls Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on Timeline.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e112 ">Video Calls</td>

          <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d150826e115 ">
            <ol>
              <li>
                <p>From Setup, in the Quick Find box, enter <kbd>Video Calls</kbd>, and then select <strong class="uicontrol">Video Calls Settings</strong>.</p>
              </li>

              <li>
                <p>Turn on Video Calls.</p>
              </li>

            </ol>
          </td>

        </tr>
      </tbody>
    </table>