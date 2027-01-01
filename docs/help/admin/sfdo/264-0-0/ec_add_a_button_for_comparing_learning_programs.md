---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a0c81d9507649256baeef1256a6d9461f646ce169e6a5eb04ceba111fa2cd9
title: Add a Button for Comparing Learning Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_a_button_for_comparing_learning_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_a_button_for_comparing_learning_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2a1545d76910811c2a9578a64ce97931e8f5027310cb2258eec159560ababd3
description: Create and add a button that advisors or other staff can use to launch the Compare Learning Program Plans screen flow from records such as cases.
products:
  - Education
release: "264"
---
# Add a Button for Comparing Learning Programs

Create and add a button that advisors or other staff can use to launch the Compare Learning Program Plans screen flow from records such as cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53253e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53253e74 ">To add a button to a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53253e74 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>View Setup &amp;
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object you want to modify, select **Buttons, Links, and Actions**.
2. Click **New Button or Link**.
3. In Label, enter Compare Program Plans. Press Tab to automatically fill the Name field.
4. From Display Type, select **Detail Page Button**.
5. From Behavior, select **Display in new window**.
6. From Content Source, select **URL**.
7. In the text box, enter the URL for your copy of the Compare Learning Program Plans screen flow. Make sure to include the input variable for the object and a return URL.
    
    For example, /flow/<your\_flow\_name>?CaseId={!Case.Id}&retUrl=/{!Case.Id}
8. Save your changes.
9. From the object management settings for Case, select **Page Layouts**.
10. Click the page layout where you want to add the button.
11. In Salesforce Mobile and Lightning Experience Actions, click **Override the predefined actions**.
12. Click **Buttons**, and then drag your button to the Salesforce Mobile and Lightning Experience Actions section.
13. Arrange the buttons as necessary, and then save your changes.