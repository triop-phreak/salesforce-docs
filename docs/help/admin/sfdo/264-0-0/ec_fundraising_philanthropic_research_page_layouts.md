---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af43012d4dea6439d08533d0a2308302affd4a940a6fd098460f67b24412b0e8
title: Update Philanthropic Research Page Layouts in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_philanthropic_research_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_philanthropic_research_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0da93717da98c26950394a44191e6628968293c944e22d90e5829103c20e469a
description: "Add buttons to Philanthropic Research record pages to easily launch the Philanthropic Research: Promote Party Philanthropic Indicator to Party Philanthropic Occurrence and Create Research Request Case flows."
products:
  - Education Cloud
release: "264"
---
# Update Philanthropic Research Page Layouts in Education

Add buttons to Philanthropic Research record pages to easily launch the Philanthropic Research: Promote Party Philanthropic Indicator to Party Philanthropic Occurrence and Create Research Request Case flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158821e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158821e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158821e42 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158821e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158821e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158821e90 ">To create and add a button to page layouts:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d158821e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full
                  Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Party Philanthropic Indicator, click **Buttons, Links, and Actions**.
2. Click **New Button or Link**.
3. In Label, enter Verify Indicator.
    
    Press Tab to automatically fill the Name field.
4. Select **Detail Page Button** as the display type.
5. Select **Display in new window** as the behavior.
6. Select **URL** as the content source.
7. In the text box, enter the URL for your copy of the Prospect Research: Promote Party Philanthropic Indicator to Party Philanthropic Occurrence flow. Make sure to include the input variable for Party Philanthropic Indicator and a return URL.
    
    For example, /flow/<your\_flow\_name>?PartyPhilanthropicIndicatorId={!PartyPhilanthropicIndicator.Id }&retUrl=/{!IF( ISNULL( PartyPhilanthropicIndicator.PartyPhilanthropicOccurrenceId) , PartyPhilanthropicIndicator.Id , PartyPhilanthropicIndicator.PartyPhilanthropicOccurrenceId)}.
8. Save your changes.
9. Add the new Verify Indicator button to your Party Philanthropic Indicator page layout.
    
    See [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US).
10. Similarly, create a Request Research button configured with the Prospect Research: Create Research Request Case flow, and add the button to the Interaction Summary, Party Philanthropic Assessment, Party Philanthropic Indicator, Party Philanthropic Milestone, and Party Philanthropic Occurrence page layouts.