---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 124168f9b971b409d5c6762963a77be90e39ac8514dc8704cd60b157d6924926
title: Show Donor Information in a Summary Card in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_see_donor_information_summary_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_see_donor_information_summary_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cadb5f47f72643173848a471b70909c4ae3df527e010b6eed1af1c62d59bf9a1
description: A Summary Card lists a person or partner's photo, name, and key information. You can include custom fields.
products:
  - Education Cloud
release: "264"
---
# Show Donor Information in a Summary Card in Education

A Summary Card lists a person or partner's photo, name, and key information. You can include custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90571e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d90571e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d90571e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90571e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90571e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90571e85 ">To set up donor profiles:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d90571e88 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From Setup, in the Quick Find box, enter Lightning, and then select **Lightning App Builder**.
2. On the page where you want to place the Summary Card, click **Edit** .
3. From the Components list, drag the **Summary Card** component to where you want it to appear on the page.
4. If needed, in the component, enter a name for this summary to replace the record name.
5. Click **Select** and move the fields that you want to include in the Summary Card to the Selected list.
    
    Recommended fields include First Name, Last Name, Billing Address, and Billing City.
6. (Optional) To add a filter to determine when the summary is visible, under Set Component Visibility, click **Add Filter**.
7. Save your work.
8. Activate the page when it's ready.
    
    You can also activate the page anytime by editing it.
    
    To make the page visible to users, activate it as an App Default.
    
    If you chose Campaign or Account as the object for this component, activate it as App Default and select the Fundraising apps where you want the component to appear. Campaign and Account home page customizations don't appear if the page is activated as an Org Default.

SEE ALSO

- [Action Launcher](https://help.salesforce.com/s/articleview?id=ind.the_action_launcher_component.htm&type=5)
- [Actionable Relationship Center](https://help.salesforce.com/s/articleview?id=ind.fsc_admin_arc_overview.htm&type=5)
- [Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleview?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5)
- [Assign Page Layouts to Profiles or Record Types](https://help.salesforce.com/s/articleview?id=platform.layouts_assigning.htm&type=5)
- [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleview?id=ind.create_an_action_launcher_deployment.htm&type=5)
- [Create Record Types](https://help.salesforce.com/s/articleview?id=platform.creating_record_types.htm&type=5)
- [Page Layouts](https://help.salesforce.com/s/articleview?id=platform.customize_layout.htm&type=5)