---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03592fdb341204fce0b04aa14e3cad0e4656c5a24a6cc3ce9dbf1e590ae944bd
title: Show Household Information on Student Management Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_display_household_information_on_student_management_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_display_household_information_on_student_management_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b17841810c1e99b9c1812afc41cebd6ec2c45e1a8dd2e288a0e6c0ff5805a67e
description: Add a relationship graph to student records to show household information. Use the graphs to view a student's household members, including parents, guardians, and siblings. You can also view the relationships between the household members.
products:
  - Education
release: "264"
---
# Show Household Information on Student Management Records

Add a relationship graph to student records to show household information. Use the graphs to view a student's household members, including parents, guardians, and siblings. You can also view the relationships between the household members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75634e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75634e74 ">To add relationship graphs to student records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75634e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. From Default templates, select **Education Cloud Person Account Relations**, and then click **Create Graph**.
4. Enter a label and a developer name for the template, and then save your changes.
5. From Setup, in the Quick Find box, find and select **Lightning App Builder**.
6. Next to the Student Management Person Account Record Page, click **Edit**.
7. In Lightning App Builder, drag the **ARC Relationship Graph** component onto the page.
8. Select the graph that you previously created as the graph name.
9. Enter a label for the graph.
10. Save your changes.

See Also:

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)