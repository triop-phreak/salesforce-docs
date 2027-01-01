---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139a3ef925603db9d530d57963e43e9890b1b29f44c6805cab3c29d4dddff891
title: Upload Test Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_testing_center_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bf33da43a1879c0546af23e68319a6af4c41d14fb1117713e266073c44a6613
description: To use your own scenarios, upload your CSV file.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Upload Test Cases

To use your own scenarios, upload your CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_upload__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_upload__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_upload__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_upload__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
              <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102316e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102316e123 ">To create and run tests in Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102316e123 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102316e123 ">To upload files to Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102316e123 ">File Upload permissions. See <a href="https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&amp;type=5&amp;language=en_US" target="_blank">Configure File Upload and Download Security
                Settings</a></td>

          </tr>
        </tbody>
      </table>

1. To upload your test scenarios, select **Upload test cases**.
2. Under Attachment click **Upload Files**. Select your testing file and, when the upload is complete, click **Done**. For uploads, you can run up to 1000 tests per file.
3. Click **Next**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)
    
    Tip You can fine-tune AI-generated test cases by downloading the AI-generated test case CSV file, making your changes, and then reuploading the CSV file to the testing center.

#### See Also

- [_Video_: Test an AI Agent in Agentforce Testing Center](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)