---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61973129ded403b230ea881ea76481537768ff1cab3eab1069bc25c996fcd33
title: Create a Meeting Concierge Playbook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_meeting_concierge_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1c3df1aece25d3254e20b8c77dfa15a52df68af492ea3d1ec9caa248e196abe
description: Create a Meeting Concierge playbook from a preconfigured template or from scratch by defining your own stages, configuring components, and selecting prompt templates and action plan templates for each stage.
products:
  - Financial Services
release: "264"
---
# Create a Meeting Concierge Playbook

Create a Meeting Concierge playbook from a preconfigured template or from scratch by defining your own stages, configuring components, and selecting prompt templates and action plan templates for each stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d274072e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">To use Financial Services</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">
              <p>Financial Services Cloud Foundations</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC
                Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">To set up Meeting Concierge</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">Einstein for Financial Services</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">To set up Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">
              <p style="margin-bottom:0;">Action Plans</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">To set up Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274072e68 ">
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Meeting Concierge Playbook from a Template

Use a preconfigured template to create a Meeting Concierge playbook. Templates include prompt templates and action plan templates for common meeting types, such as Annual Review and Prospecting, so that you can get started without building from scratch.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note These steps apply to orgs that use standard objects. If your org uses the Financial Services Cloud managed package, the playbook definition installs from the Git repository during setup. To create additional playbooks, see [Configure a Meeting Concierge Playbook from Scratch](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&release=264.0.0&type=5 "Build a playbook from scratch by defining your own stages, configuring components, and customizing the details to fit your business needs.").

1. In Setup, in the Quick Find box, find and select **Agentforce Meeting Concierge**.
2. Click **New Playbook**.
3. Select a template, and then click **Next**.
    
    Annual Review: Create a playbook for existing clients.
    
    Prospecting: Create a playbook for prospective clients.
4. Define your playbook.
    1. Enter a playbook name and developer name.
        
        Record the developer name. Flows reference the template API name as a default value to determine which playbook template to use at runtime.
    2. Enter a playbook description.
    3. Structure the meeting lifecycle by using predefined stages.
    4. Click **Save & Next**.
5. Review the Playbook, Pre-Meeting Preparation, and then click **Save & Next**.
6. Review the Playbook, In-Meeting Session, and then click **Save & Next**.
7. Review the Playbook, Post-Meeting Follow-Up, and then click **Save & Next**.
8. Assign and activate your Playbook.
    1. Select permission sets to assign the playbook to control user access.
    2. Save and activate your playbook.
9. Update the flow variables.
    
    Update the flow relevant to your data model: Meeting Concierge: Create Meeting From Event, Meeting Concierge: Create Meeting From Event Content, or Meeting Concierge: Create Meeting from Event FSC Package.
    
    1. In Setup, find and select **Flows**, and then select the relevant flow.
    2. Select the **AnnualReviewTemplate** variable and update the Default Value to the Annual Review Template API name.
    3. Select the **ProspectingTemplate** variable and update the Default Value to the Prospecting Template API name.
    4. Save your changes.

## Configure a Meeting Concierge Playbook from Scratch

Build a playbook from scratch by defining your own stages, configuring components, and customizing the details to fit your business needs.

1. In Setup, in the Quick Find box, find, and select **Agentforce Meeting Concierge**.
2. Click **New Playbook**.
3. Select to create from **Scratch**, and then click **Next**.
4. Define your playbook.
    1. Enter a Playbook name and Developer name.
    2. Enter a playbook description.
    3. Structure the meeting lifecycle by using predefined stages.
    4. Click **Save & Next**.
5. Configure your playbook Pre-Meeting Preparation stage.
    1. Select the **Client Summary** card and select a prompt template.
        
        Select Override Component Name to rename the component to meet your business needs.
        
        Select a custom or a preconfigured prompt template, such as Create Prospect Client Summary or Create Annual Review Client Summary. For the managed package, select Create Annual Review Client Summary FSC Package.
    2. Select the **Meeting Preparation Tasks** card and select an action plan.
        
        Select a custom or a preconfigured action plan template, such as Annual Review Pre Meeting Template or Prospect Pre Meeting Template.
        
        Select **Show meeting preparation tasks component**.
    3. Select the **Documents** card and select a prompt template.
        
        Select a custom or a preconfigured prompt template, such as Document Summary Prompt.
    4. Select the **Meeting Preparation Brief** card and select a prompt template.
        
        Select Override Component Name to rename the component to meet your business needs.
        
        Select a custom or a preconfigured prompt template, such as Create Prospect Preparation Brief or Create Annual Review Preparation Brief. For the managed package, select Create Annual Review Preparation Brief FSC Package.
    5. Select the **Attendee Management** card.
        
        The Attendee Management card shows attendees for the meeting.
        
        Select **Show attendee management component**.
    6. Click **Save & Next**.
6. Configure your playbook In-Meeting Session stage.
    1. Select the **Meeting Discussion Guide** card and select a prompt template.
        
        Select Override Component Name to rename the component to meet your business needs.
        
        Select a custom or a preconfigured prompt template, such as Create Annual Review Discussion Guide or Create Prospect Discussion Guide.
    2. Select the **Capture Meeting Notes and Documents** card.
        
        Take structured notes during the meeting. At least one option must be enabled to proceed.
        
        Select how to capture meeting notes: **Transcribe Audio Meeting Notes**, **Upload Meeting Notes**, or **Draft Text Meeting Notes**.
        
        Customize consent certification statement text to reflect business needs. Users must complete all certifications to turn on the Transcribe Meeting Notes button. An audit trail logs a timestamp and user ID for reporting.
        
        Set the browser microphone to the system microphone to capture meeting notes.
    3. Select the **Documents** card.
        
        Configure the card in the Pre-Meeting Preparation section.
    4. Click **Next**.
7. Configure your playbook Post-Meeting Follow-Up stage.
    1. Select the **Meeting Follow-Up Summary** card and select a prompt template.
        
        Select Override Component Name to rename the component to meet your business needs.
        
        Select a custom or a preconfigured prompt template, such as Create Annual Review Post Meeting Summary or Create Prospect Post Meeting Summary.
    2. Select the **Agentforce Actions** card and select up to 10 prompt templates or flows from the action library to power post-meeting follow-up.
        
        Select a custom or preconfigured prompt template or flow, such as Create Annual Review Client Email or Create Prospect Client Email.
        
        Select **Always On** to keep this action in the list after it runs.
    3. Select the **Meeting Follow-Up Tasks** card and select an action plan template.
        
        Select a custom or a preconfigured action plan template, such as Annual Review Post Meeting Template or Prospect Post Meeting Template.
        
        Select **Show meeting follow-up tasks component**.
    4. Select the **Documents** card.
        
        Configure the card in the Pre-Meeting Preparation section.
    5. Click **Next**.
8. Assign and activate your playbook.
    1. Select permission sets to assign the playbook to control user access.
    2. Select **Activate playbook**.
    3. Save the playbook.