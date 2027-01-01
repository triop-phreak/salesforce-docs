---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47f2f944537f532683f9e7fc63ccc24e41767401d9a4b963b33f9e1f8ce5d4d
title: Create Recruitment Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_recruitment_campaigns_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_campaigns_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff351486e1ba8c6caeb5e4a9fee51cee6b3c1b70abf37bfee385ebe0d857bc8e
description: Create recruitment campaigns to reach qualified candidates with personalized job opportunities.
products:
  - Public Sector
release: "264"
---
# Create Recruitment Campaigns

Create recruitment campaigns to reach qualified candidates with personalized job opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97797e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">To view campaign lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">Read permission on Campaign</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">To create or edit campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97797e38 ">Edit permission on Campaign AND Marketing User checkbox enabled in User Details</td>

          </tr>
        </tbody>
      </table>

Create a Campaign

1. In the Talent Recruitment Management app, navigate to the Home page.
2. In the Outbound Engagement section, click **Start** and select **Candidate Engagement**.
3. Enter a campaign name (for example, Hire Talent).
4. Select the audience type and click **Next**.
5. Select the sender email address and communication subscription, and then click **Done**.

Configure the Email Flow

1. In the Marketing app, click **Campaigns**.
2. From the campaigns list, select the campaign you created (for example, **Hire Talent**).
3. Under Flows, select **Send Candidate Engagement Emails** and click **Open Flow**.
4. In the flow, scroll down and select **Send Candidate Engagement Email**.
5. In Properties, review and customize the email content:
    
    - Subject line
    - Sender information
    - Email body and merge fields
    - Personalization and branding elements
6. Customize values for these variables as needed:
    
     
    | Variable | Description |
    | --- | --- |
    | ApplicantSiteUrl | The applicant portal URL where applicants are directed when they click a job recommendation in the email. |
    | AgencyName | The name of your agency. |
    | MaxPostingRecommendation | The maximum number of job postings to recommend. The default value is 5. |
7. Save and publish the flow.
8. Select the Schedule configuration and activate the flow.

Based on the configured schedule, the campaign triggers emails. After an email is sent, the status of the lead records for the receiving candidates is updated to Contacted.

#### See Also

- [Create Segments](https://help.salesforce.com/s/articleView?id=sf.mc_cab_create_a_segment.htm&language=en_US)
- [Send an Email Campaign](https://help.salesforce.com/s/articleView?id=sf.mc_cab_send_an_email_campaign.htm&language=en_US)
- [Create Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US)
- [Send an Email Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_message_quick_start.htm&language=en_US)