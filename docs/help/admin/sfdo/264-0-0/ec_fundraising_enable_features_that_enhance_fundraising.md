---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7af4e096c0f5fa35ab88a9d01810766169bbc5b2de39dde2bd89d065e9745d5
title: Enable Features That Enhance Fundraising in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_enable_features_that_enhance_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enable_features_that_enhance_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee3b27c243dad4ed27982322435feba8ff5391dc67825e79d88f5537b84bb28
description: Set up the components and tools that give you deeper insight into your Fundraising data and provide robust automation around Fundraising processes.
products:
  - Education Cloud
release: "264"
---
# Enable Features That Enhance Fundraising in Education

Set up the components and tools that give you deeper insight into your Fundraising data and provide robust automation around Fundraising processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168173e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d168173e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d168173e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168173e88">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d168173e91">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168173e88 ">To turn on Salesforce common components:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d168173e91 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Action Plans

Define the required tasks for a process such as a capital campaign, research and development projects, or other fundraising activities. See [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US).

Actionable Segmentation

Build datasets that contain records that join information across multiple objects according to your fundraising requirements. See [Enable Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&type=5&language=en_US).

Automatic Address Synchronization

Keep the account mailing address accurate with the Contact Point Address when you add or update the mailing address on the person account record page. See [Set Up Automatic Address Synchronization](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_constituent_addresses.htm&release=264.0.0&type=5 "Address management is vital to keeping address data accurate and organized. For constituents, use the contact fields (such as Mailing Address) and for business contacts, use the account fields (such as Billing Address). Furthermore, constituents often have multiple addresses that they use at various times of the year. Track these addresses, or track the constituent's historical addresses, so that you always send outreach materials and gift acknowledgments to the address in use by the constituent.").

**Automatically Generate and Maintain Household Names and Greetings**

Create household accounts for person accounts automatically without writing custom code. Keep household account names and greetings accurate and professional as family dynamics change. Define formula-based patterns, and automatically recalculate household names whenever you add, remove, or update members. Household Naming listens for changes to household membership and member details, then recalculates names in real time. See [Automatically Generate and Maintain Household Names and Greetings](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_automatic_household_naming.htm&language=en_US).

**Automatic Household Soft Credits**

Create gift soft credits for eligible household members when you create a gift transaction through Gift Entry, gift commitment processing, or the Business Process API. See

- Create Soft Credits for Household Members Automatically.

Interest Tags

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not enabled in your org, don't enable them. After you turn on Person Accounts in your organization, you can't turn off the feature. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

Interaction Summaries

Capture structured, searchable notes of meetings with donors that use smart search and filters. Add tags for advancement topics to create action items, all in one place. See [Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&type=5&language=en_US).

Life Events

Capture and visualize important life events of donors to deepen relationships by using the details to identify opportunities and devise personalized offers and engagement. See [Events and Milestones](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_life_events_business_milestones_overview.htm&type=5&language=en_US).

Record Alert

Alert staff members who are responsible for fundraising to the changes in records that require action so that the staff can take the necessary action. See [Turn on Record Alert Access](https://help.salesforce.com/s/articleView?id=ind.record_alerts_turn_on_access.htm&type=5&language=en_US).

Timeline

Bring multiple objects into one list so that staff can reference a chronological view of constituent engagement to evaluate the progress and act. See [Set Up a Timeline in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline_client_information.htm&type=5&language=en_US).