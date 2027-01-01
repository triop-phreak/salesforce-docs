---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d4fe8b405c4de916b4a18337aed0a31eab7515b01f7bb2e565895f1d4fd364f
title: Philanthropic Research Records in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_philanthropic_research_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_philanthropic_research_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fabb1c3c68a00c2690b3f1ea84588717029f1f3d6ea772e892e1c4caca12abb
description: Build philanthropic relationships by using Fundraising objects to identify, track, and act on data of a person or an organization.
products:
  - Education Cloud
release: "264"
---
# Philanthropic Research Records in Education

Build philanthropic relationships by using Fundraising objects to identify, track, and act on data of a person or an organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116215e41">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d116215e41 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d116215e41 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116215e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116215e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116215e90 ">To work with philanthropic records:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d116215e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified
                  Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Party Philanthropic Indicator Record

Party Philanthropic Indicator records represent an unconfirmed or soft indication that highlights a person's wealth or growth potential. If you have a person or organization whose involvement makes them a good candidate for building a relationship, create a Party Philanthropic Indicator record for that account.

1. From the account page for a person or an organization, on the Party Philanthropic Indicators related list, click **New**.
2. Enter the relevant information, and then save your changes.

## Create a Party Philanthropic Assessment Record

Party Philanthropic Assessment records represent a formalized assessment of wealth when a rating takes place, such as a third-party wealth assessment, a property valuation, a financial asset assessment, or an internal assessment.

1. From the account page for a person or an organization, under Party Philanthropic Assessments, click **New**.
2. Enter the relevant information, and then save your changes.

## Create a Party Philanthropic Occurrence Record

Launch a flow from a Party Philanthropic Indicator record to create a Party Philanthropic Occurrence record for a person or an organization. Party Philanthropic Occurrence records represent a confirmed or financially quantifiable occurrence in which a person’s wealth changes.

Before you create an occurrence record, review the party philanthropic assessment records for the account, and make sure you have enough information to move forward with that person or organization.

![Verify Indicator button on the Party Philanthropic Indicator record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/fundraising_verify_indicator.png)

1. From the account page for an individual or organization, open a Party Philanthropic Indicator record.
2. Click **Verify Indicator**.
    
    The flow creates a Party Philanthropic Occurrence record for the individual or organization and updates the status of the Party Philanthropic Indicator record to Promoted.

## Create a Party Philanthropic Milestone Record

Run a schedule-triggered flow to create a Party Philanthropic Milestone record based on the current date, fiscal year, and constituent role types passed into the flow.

Run the Prospect Research: Create Party Philanthropic Milestone flow. See [Philanthropic Research Automation](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_philanthropic_research_automation.htm&release=264.0.0&type=5 "Use flows and Data Processing Engine (DPE) definitions to create and manage philanthropic research records. To customize a flow, clone, make your changes, and then activate the cloned flow.").