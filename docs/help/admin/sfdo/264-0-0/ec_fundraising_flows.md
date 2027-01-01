---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1cbfbd171bca81f473d50a9253267fcc47932771ae07a1f74e101a7bc49af41
title: Fundraising Flows in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff3d8af1685deb0d98e8c46f1607cbc9e9ff5843e2b028cd50768544b88e28a5
description: Learn about the flows that are included in Fundraising.
products:
  - Education Cloud
release: "264"
---
# Fundraising Flows in Education

Learn about the flows that are included in Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162608e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d162608e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d162608e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Unless noted otherwise, the flows are active and in use in your org. To customize any of them, clone, make your changes, and then activate the cloned flow. For example, you can add custom fields to the screens in the gift commitment flows. After the flow is activated, create a quick action to launch your cloned flow.

## Automate Gift Entry and Processing

Learn about the Fundraising flows for creating and processing gift entries.

Manage Gift Entries

Creates and updates a gift entry.

Process Gift Batch

Processes gift entries in a specified gift batch.

Process Gift Entries

Processes a gift entry and generates the entry's gift transaction, gift transaction designation, and gift soft credit records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important We don’t recommend or support the use of Gift Entry related Lightning web components for custom purposes.

## Automate Gift Commitment Processing

Learn about the Fundraising flows that make managing gift commitments easy.

Close Gift Commitment

Updates the status of a gift commitment to Closed and updates the status of the associated gift transactions.

Coordinate Gift Commitment Processing

Runs batch jobs that update gift commitments based on associated gift commitment schedules and gift transactions. The Coordinate Gift Commitment Processing flow runs on a schedule that your Salesforce admin sets up.

Get Gift Commitments

Retrieves the active gift commitments for a donor or a gift commitment.

Manage Gift Commitment Schedule

Creates and updates recurring and custom gift commitment schedules.

Manage Gift Designations

Assigns gift designations to the associated gift commitment or gift transactions.

Process Gift Commitment

Processes a gift commitment associated with gift commitment schedules or gift transactions. Process Gift Commitment is triggered from the Coordinate Gift Commitment Processing flow that runs on a schedule your Salesforce admin sets up. ​To process gift commitments instantly, add a custom action to the commitment and associate the action with the Process Gift Commitment flow, or call the flow from a custom record-triggered flow.

Pause | Resume

Pauses a gift commitment schedule for a fixed period of time or indefinitely, and resumes a paused gift commitment schedule.

Update Recurring Schedule

Updates a recurring gift commitment schedule.

## Philanthropic Research Processing

Store, maintain, and intuitively interact with a comprehensive variety of relationship management elements, including assignments, ratings, proposals, stages, and interests.

Prospect Research: Create Party Philanthropic Assessment Record

Creates a party philanthropic assessment record for philanthropic research.

Prospect Research: Create Party Philanthropic Milestone

Initiates a Data Processing Engine job to create a Party Philanthropic Milestone record based on the current date, fiscal year, and constituent role types passed into the flow. Sends an email to the flow user if the job fails.

Prospect Research: Create Party Philanthropic Research Profile

Creates a party philanthropic research profile and links it to a case for tracking.

Prospect Research: Create Research Request Case

Create a case record for a research request based on the flow user’s input.

Prospect Research: Get Interaction or Philanthropic Details

Gets interaction or philanthropic details for the prompt template that triggered the flow. Adds details of the interaction or philanthropic records to the prompt instructions.

Prospect Research: Promote Party Philanthropic Indicator to Party Philanthropic Occurrence

Creates a party philanthropic occurrence record if one doesn't already exist for the Party Philanthropic Indicator, and associates the indicator with the new occurrence.

## Advancement-Specific Data Processing

Educational institutions can maintain, look up, summarize and report on different designations, allocations, or funds as the destination for gifts.

Advancement: Change Constituent Role

Update the advancement type on a contact profile when a constituent role is inserted or updated, based on the rank of active constituent roles.

Advancement: Create Gift Transaction

Populates gift transaction fields with data from the contact profile based on the advancement type and the contact profile's most recent graduation date.

Advancement: Create Gift Commitment Schedule

Populates gift commitment schedule fields with data from the contact profile based on the advancement type and the contact profile's most recent graduation date.

Advancement: Create Gift Soft Credit

Populates gift soft credit fields with data from the contact profile based on the advancement type and the contact profile's most recent graduation date.

SEE ALSO

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Customize a Prepackaged Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_flows.htm&language=en_US)
- [Create a Quick Action for a Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_quick_actions.htm&language=en_US)
- [Gift Designations](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_designations.htm&release=264.0.0&type=5 "A gift designation is a fund that represents a specific purpose for a gift, such as an earthquake relocation fund and a fund for after-school care in an underserved community. Quickly allocate incoming donations to specific funds with gift designations.")
- [Gift Commitments](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_commitments.htm&release=264.0.0&type=5 "Use the Fundraising app to manage all types of gift commitments, both monetary and in kind. You can track gifts for particular opportunities and campaigns, change transaction schedules, and update donation amounts. Automated tasks simplify handling recurring donations. You can also easily monitor upcoming, missed, failed, and recently paid and refunded transactions.")
- [Set Up Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_fundraising.htm&release=264.0.0&type=5 "Enable Fundraising, configure user profiles, users, and permissions, and set up key features and automation so users can get started using Fundraising.")