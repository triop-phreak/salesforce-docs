---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fa8dd5ff3e88b89e8c0a1a0d9ebe08d4128cfd9ccfa3aa6e26d00ca6cc2abfb
title: Use Case Example Stage Management for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f66f3f4f3d378f2dc16a0e012ee4e1ac7554b724de8b438f75539ac43bf816f
description: To learn how to restrict the Stage field values on an Application Form Product, review a personal loan application scenario, and then learn how to set it up.
products:
  - Financial Services
release: "264"
---
# Use Case Example Stage Management for Digital Origination for Lending

To learn how to restrict the Stage field values on an Application Form Product, review a personal loan application scenario, and then learn how to set it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Stage Management streamlines complex business processes with defined stage transition criteria and a stage transition plan for each stage of a workflow. For Digital Origination for Lending, use Stage Management to restrict Stage field values and actions on an Application Form Product. This makes sure that users follow defined transitions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

When a personal loan application is submitted, the Stage field on the Application Form Product is updated to Intake. At this point, agents are granted read/write access to complete the application, while underwriters have no access. However, when the Stage field changes to Contract Generation, agents are given read-only access, and underwriters gain read/write access to generate a contract for the applicant.

First, set up Compliant Data Sharing to control the data that gets shared with users. Create participant roles for Application Form, Application Form Product, and Party Profile objects that grant users read only, read/write, and no access to the objects. Then create the Underwriter Group and Agent Group participant groups.

Next, create a mapping from the participant role name to the participant role ID and from the participant group name to the participant group ID by using an APEX class and a flow.

Then, create three decision matrices that determine the user access level, visibility status, and stage value when the application form product is in a defined stage, such as Intake and Contract Generation. Create a stage definition for the Application Form Product reference object and the Stage field. Finally, create and activate the Digital Lending Stage Management transitions.

## Next Steps

To build this example, complete the tasks under Stage Management for Digital Lending in the Table of Contents.