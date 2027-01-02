---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6ecad349f3b3e0f7e21093a6ed4e708c991e8697671e6201dac7d543e44b714
title: Survey Question Page Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-question-page-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-question-page-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a0d9aeffbfd2a4a60bdb4b5d7221a0df528dbc35b49cf3bf059addc5daade30
products:
  - Feedback Management
---

# Survey Question Page Output

The details of the question page in the survey.

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Property Name
    </th>
    <th>
      Type
    </th>
    <th>
      Description
    </th>
    <th>
      Filter Group and Version
    </th>
    <th>
      Available Version
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>label</code>
    </td>
    <td>
      String
    </td>
    <td>
      The label of the survey page.
    </td>
    <td>
      Small, 56.0
    </td>
    <td>
      56.0
    </td>
  </tr>
  <tr>
    <td>
      <code>name</code>
    </td>
    <td>
      String
    </td>
    <td>
      The API name of the survey page.
    </td>
    <td>
      Small, 56.0
    </td>
    <td>
      56.0
    </td>
  </tr>
  <tr>
    <td>
      <code>surveyQuestions</code>
    </td>
    <td>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect_responses_survey_nps_question_output.md" title="Output representation of the details of the NPS question on the survey page.">NPS Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect_responses_survey_selection_question_output.md" title="Output representation of the details of the boolean, rating, single-selection, or multiple-selection question on the survey page.">Selection Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect_responses_survey_short_text_question_output.md" title="Output representation of the details of the short-text question on the survey page.">ShortText Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect_responses_survey_text_question_output.md" title="Output representation of the details of the text question on the survey page.">Text Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect_responses_survey_question_output.md" title="Output representation of the details of the question on the survey page.">Other Question Type</a>
      </p>
    </td>
    <td>
      List of survey questions.
    </td>
    <td>
      Small, 56.0
    </td>
    <td>
      56.0
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

