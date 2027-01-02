---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b04055f98cc5e03c8e0634a5916fcba531628fd46b2dcf52ebf303591787a1c
title: Survey Question Page Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-question-page-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-question-page-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d39497e88bf7f4a541c0f15c7d7155679e8f2ce58a0f360f3ac8e629c0ebe0b1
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
      v1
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
      v1
    </td>
  </tr>
  <tr>
    <td>
      <code>surveyQuestions</code>
    </td>
    <td>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys_responses_survey_nps_question_output_unauth_apis.md" title="Output representation of the details of the NPS question on the survey page.">NPS Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys_responses_survey_selection_question_output_unauth_apis.md" title="Output representation of the details of the boolean, rating, single-selection, or multiple-selection question on the survey page.">Selection Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys_responses_survey_short_text_question_output_unauth_apis.md" title="Output representation of the details of the short-text question on the survey page.">ShortText Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys_responses_survey_text_question_output_unauth_apis.md" title="Output representation of the details of the text question on the survey page.">Text Question Type</a>
      </p>
      <p>
        <a href="https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys_responses_survey_question_output_unauth_apis.md" title="Output representation of the details of the question on the survey page.">Other Question Type</a>
      </p>
    </td>
    <td>
      List of survey questions.
    </td>
    <td>
      v1
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

