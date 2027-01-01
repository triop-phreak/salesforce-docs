---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7472f71423a720a686096bce7ee0486d3ead45e9f846921bdf422a2f07320d05
title: Design Ethical AI Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_ethical_model_building.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_ethical_model_building.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51c0cb7c201d9b98caa1b0cc01149124cfa571a45077041338ea7e189c470592
description: Salesforce offers guidance to help you practice ethical use of artificial intelligence (AI) in your business.
products:
  - Data 360
release: "264"
---
# Design Ethical AI Models

Salesforce offers guidance to help you practice ethical use of artificial intelligence (AI) in your business.

## Ethical AI at Salesforce

Ethical AI is an essential part of Salesforce's commitment to the ethical and humane use of technology. For an overview, check out these resources.

- [Ethical and Humane Use](https://www.salesforce.com/company/ethical-and-humane-use/) at Salesforce
- [Responsible Creation of Artificial Intelligence](https://trailhead.salesforce.com/en/content/learn/modules/responsible-creation-of-artificial-intelligence) Trailhead module

## Bias in Modeling Data

Bias in data can lead to unfair or inaccurate predictions that can unintentionally disadvantage certain groups or skew business outcomes. In AI Models (formerly Einstein Studio), building ethical models starts with understanding where bias exists in your data and taking proactive actions to minimize its impact throughout the model lifecycle.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Binary or Multiclass Models">
        <caption>Binary or Multiclass Models</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207550e68"><strong>BIAS TYPE</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207550e72"><strong>SCENARIO</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207550e76"><strong>Recommended Action</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="BIAS TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e68 ">Historical</td>

            <td data-label="SCENARIO" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e72 ">
              <p>Past data reflects existing inequalities or human decisions that weren't
                objective. </p>
              <p style="margin-bottom:0;">For example, a model that predicts customer prioritization can perpetuate
                service quality imbalances by continually favoring existing customer profiles.
                Historical support data indicates that certain customers received faster
                resolutions due to perceived importance or spending power.</p>
            </td>

            <td data-label="Recommended Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e76 ">
              <p>Before deployment, audit or test models that use diverse datasets and fairness
                metrics to check for bias.</p>
              <p style="margin-bottom:0;">To detect and address misclassifications, implement a human-in-the-loop review
                process for critical decisions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="BIAS TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e68 ">Variable (Feature)</td>

            <td data-label="SCENARIO" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e72 ">
              <p>Input variables that are used to train a model unfairly influence predictions or
                reveal hidden bias. They’re introduced by choice or are a representation of
                variables in your data. Bias occurs when certain attributes, such as location,
                age, or gender, disproportionately influence predictions.</p>
              <p style="margin-bottom:0;">For example, a model that predicts customer satisfaction uses the “preferred
                communication channel” variable. Some customer segments prefer specific channels
                (chat, phone, or email) because of age, accessibility, or cultural factors. The
                model misjudges satisfaction for groups that engage through less-dominant
                channels. </p>
            </td>

            <td data-label="Recommended Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e76 ">
              <p>Before deployment, audit or test models that use diverse datasets and fairness
                metrics to check for bias. </p>
              <p>Remove or modify variables that directly reference sensitive attributes, or
                replace them with less biased proxies.</p>
              <p>Change decision thresholds for underrepresented groups to mitigate unfair
                outcomes.</p>
              <p style="margin-bottom:0;">To detect and address misclassifications, implement a human-in-the-loop review
                process for critical decisions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="BIAS TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e68 ">Labeling</td>

            <td data-label="SCENARIO" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e72 ">
              <p>Outcomes in data are inconsistently or unfairly labeled due to inconsistent,
                inaccurate, or subjective judgment.</p>
              <p style="margin-bottom:0;">For example, a model that predicts churn uses the churn label “no purchase in 90
                days”. However, some customers can have long buying cycles, such as seasonal
                shoppers. The model predicts that these customers “churned” even though their
                consumer behavior is normal for their segment.</p>
            </td>

            <td data-label="Recommended Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e76 ">
              <p>Audit labels to ensure that they accurately reflect the real-world outcome. </p>
              <p style="margin-bottom:0;">Exclude data points where labels are clearly inconsistent or subjective. Ensure
                that segments that were misrepresented have sufficient examples with correct
                labels.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="BIAS TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e68 ">Sampling</td>

            <td data-label="SCENARIO" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e72 ">
              <p>Training data isn’t diverse enough to represent customers or use cases. </p>
              <p style="margin-bottom:0;">For example, a model that predicts the likelihood to purchase overestimates
                engagement or satisfaction scores. Because inactive or churned customers are
                underrepresented, the model hasn’t learned from less active customer segments.
              </p>
            </td>

            <td data-label="Recommended Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d207550e76 ">Audit training data to identify which segments of your customer base or use
              cases are underrepresented. Also, compare model performance across different
              segments to identify disparities.</td>

          </tr>
        </tbody>
      </table>