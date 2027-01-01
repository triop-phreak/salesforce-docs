---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65063f8ca73371cede04b0cd8bc842aa541a6164afed0720a778b677a1d90f5d
title: Philanthropic Research Automation in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_philanthropic_research_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_philanthropic_research_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 446de7214bb0f4f10f7ed1f22ea3d2fb1db8bfa9f6f09cba7494dbf4bea32e7c
description: Use flows and Data Processing Engine (DPE) definitions to create and manage philanthropic research records. To customize a flow, clone, make your changes, and then activate the cloned flow.
products:
  - Education Cloud
release: "264"
---
# Philanthropic Research Automation in Education

Use flows and Data Processing Engine (DPE) definitions to create and manage philanthropic research records. To customize a flow, clone, make your changes, and then activate the cloned flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37166e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37166e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37166e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Prospect Research: Promote Party Philanthropic Indicator to Party Philanthropic Occurrence Flow

Creates a party philanthropic occurrence record if one doesn't already exist for the Party Philanthropic Indicator, and associates the indicator with the new occurrence.

Prospect Research: Create Party Philanthropic Milestone Flow

Initiates a DPE job to create a Party Philanthropic Milestone record based on the current date, fiscal year, and constituent role types passed into the flow. Sends an email to the flow user if the job fails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

This flow contains two values in the ConstituentRoleRoleTypes variable. If you add constituent roles, make sure you place a comma between the roles without spaces.

Create Party Categories DPE Definition

Creates party category records with appropriate classifications based on a donor's giving status. If the donor gave last year but not this year, the job assigns the LYBUNT and Lapsed Donor classifications. If the donor’s last giving was before last year and hasn’t given since then, the job assigns SYBUNT and Lapsed Donor. If the donor gives in the current year, the job clears these classifications.

Create Prospect Research Milestone DPE Definition

Creates a Party Philanthropic Milestone with a milestone date of current job run that combines the data from the person account and contact profile. The job then iterates through each Party Philanthropic Assessment record, filling in missing financial information using the latest assessment’s data. It also counts the Party Philanthropic indicators, occurrences, and assessments, totaling them and setting the value on the Party Philanthropic Milestone.

Before you run a DPE job, clone and activate it. To avoid problems with the Prospect Research: Create Party Philanthropic Milestone flow, leave the API name for the DPE job as Create\_Prospect\_Research\_Milestone when you save the DPE job.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

Prospect Research: Create Research Request Case Flow

Creates a case for a philanthropic research request.

Prospect Research: Get Interaction or Philanthropic Details Flow

Gets the details of the interaction summary, party philanthropic assessment, party philanthropic indicator, or party philanthropic occurrence record.

Prospect Research: Get Interaction or Philanthropic Details Flow

Gets the details of the interaction summary, party philanthropic assessment, party philanthropic indicator, or party philanthropic occurrence record.

Prospect Research: Get Interaction or Philanthropic Details Flow

Gets the details of the interaction summary, party philanthropic assessment, party philanthropic indicator, or party philanthropic occurrence record.

Update Planned Gift Flow

Updates the deferred future value, future value, and present value of the planned gift with an ID that matches the plannedGiftId that’s passed into the screen flow.

Update Planned Gift Values Flow

Updates the deferred future value, future value, and present value of a planned gift based on the gift type passed into the subflow.

Update Planned Gift When Expectancy Changes Flow

Updates the deferred future value, future value, and present value of a planned gift when the expectancy field of the planned gift record changes.