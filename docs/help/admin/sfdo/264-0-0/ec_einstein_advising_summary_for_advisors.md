---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3508335c49990f939080b37bbf846e6c4a5d88f59bfc2902420cb1001713e6ee
title: Einstein Advising Summary for Advisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_einstein_advising_summary_for_advisors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_einstein_advising_summary_for_advisors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87037d7739799398ec37ff6d5bcfdca5db2a3cca987416b1a8fd5326078eee1e
description: Before an appointment or when a learner needs support, advisors can review an AI-generated summary of the learner’s case, academic progress, alerts, tasks, plans, assessments, and interactions. Edit and save the summary as a comment on the case.
products:
  - Education
release: "264"
---
# Einstein Advising Summary for Advisors

Before an appointment or when a learner needs support, advisors can review an AI-generated summary of the learner’s case, academic progress, alerts, tasks, plans, assessments, and interactions. Edit and save the summary as a comment on the case.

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

Use Einstein Advising Summary to generate advising case summaries that include details of a learner’s:

- Academic terms (current GPA, credits, enrollment)
- Case
- Case engagement (active alerts, open tasks, upcoming appointments, action plans, and care plans)
- Interaction summaries
- Support program enrollments and intake assessment responses
- Pulse check responses

You can review, edit, and save the summaries to view them as comments on the learner’s related case record.

The Einstein Advising Summary feature uses the Einstein Summary component with these resources from Education Cloud:

  
| Resource Name | Resource Type | Description |
| --- | --- | --- |
| Summarize Advising Case | Prompt Template | Standard prompt template of the field generation type for summarizing advising cases. |
| Summarize Learner Case | Prompt Flow | Template-triggered prompt flow that gets the details of records related to a learner’s case and sends a summary of those details to the Summarize Advising Case prompt template as prompt instructions. |
| Get Academic Term Details | Invocable Action | REST API action to get the details of the academic term that the learner is enrolled in. |
| Get Interaction Summaries and Care Plans | Invocable Action | REST API action to get the interaction summaries and care plans related to the learner’s case. |
| Get Assessments | Invocable Action | REST API action to get the program enrollment (intake) assessments and the pulse check assessments related to the learner’s case. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

SEE ALSO:

- [Einstein Summary](https://help.salesforce.com/s/articleview?id=ind.einstein_summary.htm)
- [Einstein Usage](https://help.salesforce.com/s/articleview?id=ai.generative_ai_usage.htm)
- [Einstein and Data Usage](https://help.salesforce.com/s/articleview?id=xcloud.admin_einstein_features_data_usage.htm)

- **[Set Up Einstein Advising Summary](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_einstein_advising_summary.htm&release=264.0.0&type=5)**  
    Enable Einstein and configure the Einstein Summary component to use Einstein Advising Summary.
- **[Create an Advising Summary](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_advising_summary.htm&release=264.0.0&type=5)**  
    Use Einstein Advising Summary in Education Cloud to summarize a learner’s advising case.