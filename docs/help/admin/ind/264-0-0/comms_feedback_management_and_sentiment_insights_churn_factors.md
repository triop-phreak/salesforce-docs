---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12deec4ea187eac2f1ae490b05a48eaf77ea7efcff3fe3a2eb9b1bca09fb1e29
title: Feedback Management and Sentiment Insights Churn Factors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_feedback_management_and_sentiment_insights_churn_factors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_feedback_management_and_sentiment_insights_churn_factors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32b3da019974b3a05ce59252d9479efc7fd6ae95a4d9a1751f979e67c3e2d1bd
description: Apart from the factors recommended by TM Forum for subscriber churn, the machine learning model used for predicting subscriber churn includes these factors.
products:
  - Communications
release: "264"
---
# Feedback Management and Sentiment Insights Churn Factors

Apart from the factors recommended by TM Forum for subscriber churn, the machine learning model used for predicting subscriber churn includes these factors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="">
      <caption>
      </caption><colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54962e40">Factor Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54962e43">Factor</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54962e46">Datasource (Object)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Factor Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54962e40 ">
            <p>Feedback Management Features</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> These features are available with
                  the Feedback Management - Starter license or the Feedback
                  Management - Growth license.</div>
              </div>
            </div>
          </td>

          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 ">
            <p><strong>Sum of NPS</strong>: The difference between the percentage of promoters
              and detractors for each subscriber’s account.</p>
            <p style="margin-bottom:0;">Participants who score 9 or 10 are considered as promoters.
              Participants who score less than 6 are considered as detractors.</p>
          </td>

          <td data-label="Datasource (Object)" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54962e46 ">
            <ul>
              <li>Survey</li>

              <li>Survey Question</li>

              <li>Survey Response</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 "><strong>Sum of CSAT</strong>: The average of all the CSAT scores for each
            subscriber’s contact.</td>

        </tr>
        <tr class="">
          <td data-label="Factor Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d54962e40 ">
            <p>Sentiment Insights Features</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> These features are available with
                  the Feedback Management - Starter license or the Feedback
                  Management - Growth license, and the Sentiment Insights
                  license.</div>
              </div>
            </div>
          </td>

          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 "><strong>Total Positive Score</strong>: The Overall Sentiment Score value in the
            AI Sentiment Result record when the Overall Sentiment Type is Positive.
            The AI Sentiment Result record associated with the contacts of your
            subscribers’ accounts is considered.</td>

          <td data-label="Datasource (Object)" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d54962e46 ">AI Sentiment Result</td>

        </tr>
        <tr class="">
          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 "><strong>Total Negative Score</strong>: The Overall Sentiment Score value in the
            AI Sentiment Result record when the Overall Sentiment Type is Negative.
            The AI Sentiment Result record associated with the contacts of your
            subscribers’ accounts is considered.</td>

        </tr>
        <tr class="">
          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 "><strong>Total Mixed Score</strong>: The Overall Sentiment Score value in the AI
            Sentiment Result record when the Overall Sentiment Type is Mixed. The AI
            Sentiment Result record associated with the contacts of your
            subscribers’ accounts is considered.</td>

        </tr>
        <tr class="">
          <td data-label="Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d54962e43 "><strong>Total Neutral Score</strong>: The Overall Sentiment Score value in the
            AI Sentiment Result record when the Overall Sentiment Type is Neutral.
            The AI Sentiment Result record associated with the contacts of your
            subscribers’ accounts is considered.</td>

        </tr>
      </tbody>
    </table>