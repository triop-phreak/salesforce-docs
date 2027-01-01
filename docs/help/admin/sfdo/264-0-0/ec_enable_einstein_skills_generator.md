---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79fdd57079a54b6c1999f243decba0a8ae524339faa31394e8756b6f81dfb32f
title: Enable Einstein Skills Generator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enable_einstein_skills_generator.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_einstein_skills_generator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5330bcca4219748fb74270cb94104d99b77f7d109fdfd52137e6c6df346774
description: Configure Salesforce to enable Einstein Skills Generator in the Learning Wizard.
products:
  - Education
release: "264"
---
# Enable Einstein Skills Generator

Configure Salesforce to enable Einstein Skills Generator in the Learning Wizard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Education Cloud and the
                Agentforce for Education add-on license.
              </p>
              <p style="margin-bottom:0;">To purchase the
                Agentforce for Education add-on, contact your Salesforce account
                executive.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61471e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61471e71 ">To enable Skills Generator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61471e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you enable Einstein Skills Generator, complete these prerequisites. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

- Make sure that Academic Operations is set up for your org.
- Create a skill learning achievement record type.
- Map the skill learning achievement type to the skill record type by creating a skill learning achievement configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Einstein Skills Generator uses [Einstein Generative AI](https://help.salesforce.com/s/articleview?id=ai.generative_ai_about.htm) and consumes Einstein Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleview?id=ai.generative_ai_solutions.htm) are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) for more information.

1. Enable Einstein Skills Generator.
    1. From Setup, in the Quick Find box, enter Set Up and then select **Set Up Education Cloud**.
    2. Under Set Up Einstein for Education Cloud, enable Einstein AI and then Einstein for Education Cloud. This action turns on only Skills Generator and no other Education Cloud generative AI features.
2. Provide the required permissions to users.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. From the list, select the user that requires access to Einstein Skills Generator.
    3. Under Permission Set Assignments, click **Edit Assignments**.
    4. Add the Einstein for Education Cloud Access permission set.
    5. Save your changes.