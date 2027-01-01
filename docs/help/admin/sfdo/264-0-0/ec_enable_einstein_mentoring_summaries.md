---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6103c647f6a5d3dd680f769ba7bf3ede1d0734e05192e3750d45accd2c62fe8
title: Enable Einstein Mentoring Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enable_einstein_mentoring_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_einstein_mentoring_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2209a09abf1b3e9831d0b53d92afd45de85552fa108ce0bcc03f0f67bef9d41f
description: Configure your Education Cloud org to use Einstein Mentoring Summaries.
products:
  - Education
release: "264"
---
# Enable Einstein Mentoring Summaries

Configure your Education Cloud org to use Einstein Mentoring Summaries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with Education Cloud and the Agentforce for Education add-on license. Einstein
                generative AI is available in Lightning Experience.</p>
              <p style="margin-bottom:0;">To purchase the Agentforce for
                Education add-on, contact your Salesforce account executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

 
| User Permissions Needed |   |
| --- | --- |
| To enable Mentoring Summaries: | Education Cloud Full Access |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Einstein Mentoring Summaries uses [Einstein Generative AI](https://help.salesforce.com/s/articleview?id=ai.generative_ai_about.htm&type=5) and consumes Einstein Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleview?id=ai.generative_ai_solutions.htm&type=5) are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) for more information.

1. Turn on Mentoring. See [Set Up Mentoring](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5 "Set up Mentoring in Education Cloud to provide and manage mentoring benefits and programs that connect learners with mentors based on shared interests and goals.").
2. Enable Einstein Comparison View.
    1. From Setup, in the Quick Find box, enter Set Up, and then select **Set Up Education Cloud**.
    2. Under Set Up Einstein for Education Cloud, turn on Einstein AI.
    3. Turn on Enable Einstein Comparison View.
3. Provide the required permissions to users.
    1. In Setup, find and select **Users**.
    2. From the list, select the user that requires access to Einstein Mentoring Summaries.
    3. Under Permission Set Assignments, click **Edit Assignments**.
    4. Add the Einstein for Education Cloud Access permission set.
    5. Save your changes.