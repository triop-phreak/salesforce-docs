---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f13c7b3ae9a03c7e0e3d6c69403d5091eab573fb85250d57b8de93aabc989c87
title: Request Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_flow_approval_processes_request_approval_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_flow_approval_processes_request_approval_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48a16c9b337a5c7ddeacce27587482af7b8e3aa7b5fab551c9ad18ff96ca20ed
description: Use the Request Approval component so credentialed site visitors can submit a record for approval. You can configure one flow approval process in the Request Approval component.
products:
  - Experiences
release: "264"
---
# Request Approval

Use the Request Approval component so credentialed site visitors can submit a record for approval. You can configure one flow approval process in the Request Approval component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37824e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">To submit a record for approval in an Experience Builder site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37824e71 ">Be a member of the site and have access to the record</td>

          </tr>
        </tbody>
      </table>

Before you add the Request Approval component to an object details page, design an autolaunched flow approval process. Consider the input that you want from credentialed site visitors. To require credentialed site visitors to select an approver, assign one or more approval steps to the `firstApprover` input variable. To expose submitter comments to approvers, use the `submissionComments` input variable. Test and activate the flow approval process.

To configure multiple flow approval processes for an object details page, see [Request Approvals](https://help.salesforce.com/s/articleView?id=experience.rss_flow_approval_processes_request_approvals_component.htm&release=264.0.0&type=5 "Use the Request Approvals component so credentialed site visitors can submit a record for approval. You can configure up to 10 flow approval processes in the Request Approvals component.").

1. Build a flow approval process in Flow Builder.
2. Activate the flow approval process.
3. In Experience Builder, go to the relevant object details page.
4. Drag the Request Approval component into position on an object details page in your site.
    
    ![Request Approval component in Components panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_request_approval_component.png)
5. Configure the component to affect how it appears to site visitors.
    
    ![Request Approval component Properties panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_request_approval_component_properties.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)
    
    Important The Record ID is set automatically. Don’t change the field value.
    
     
    | Property | Details |
    | --- | --- |
    | **Title** | The component title that credentialed site visitors see at run time. The default is Request Approval. |
    | **Flow Approval Process** | The active, autolaunched flow approval process to run when a credentialed site visitor clicks Start. |
    | **Flow Approval Process Label** | A label that identifies the flow approval process to credentialed site visitors. |
    | **Hide submitter comments** | Select to hide the Approval Request Comments field from credentialed site visitors. The component shows the field by default. |
    | **Require submitter to select an approver** | Select to require that the credentialed site visitor select an approver before submitting. Select this option if the flow approval process assigns one or more steps to the `firstApprover` input variable, to prevent the flow approval process from failing. |
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip Changes you make don’t affect how the component appears in Experience Builder.
6. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Sample Request Approval component.

![A Request Approval component on an object details page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_request_approval_component_example.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")
- [_Automate Your Business Processes_: Configure a Single Flow Approval Process for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approval_component_to_site.htm&type=5&language=en_US)