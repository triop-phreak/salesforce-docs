---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 369418cc622c7f6630653a3669f076fc6c3ccc0e338bd825b270be60ae17fb98
title: Configure Decision Explainer for Price Waterfall
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_decision_explainer_for_price_waterfall.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_decision_explainer_for_price_waterfall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1c4538cdb88a6eae53890e7875dd60b96430a5a3517e9eab06e07747c8fb24f
description: Map expression set message tokens and explainability message templates to pricing elements to customize the decision explanations in the price waterfall.
products:
  - Revenue Cloud
release: "264"
---
# Configure Decision Explainer for Price Waterfall

Map expression set message tokens and explainability message templates to pricing elements to customize the decision explanations in the price waterfall.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d235636e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235636e82 ">To configure decision explainer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235636e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

## Create an Expression Set Message Token

Create tokens to represent specific values (like a net unit price) that you want to display dynamically in your explanation messages.

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Expression Set Message Token.**
2. Click **New Expression Set Message Token**.
3. Provide a Name, Label, and Description (optional). For example, enter NetUnitPrice as the name and label.
4. Save your changes to use the token in explainability messages.

## Create an Explainability Message Template

Define the success and failure messages that appear in the waterfall, and embed your tokens to show dynamic values.

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Message Template**.
2. Click **New Explainability Message Template**.
3. Specify these details:
    - - Name: Enter a name, for example, Successful message.
        - Label: Enter a label.
        - Message: Enter your custom text. To use a token, follow the format ${TokenName}. Example: My net unit price is ${NetUnitPrice}.
        - Expression Set Step Type: Business Element.
        - Usage Type: Pricing.
4. Save your changes.
5. Repeat these steps to create a template for failure messages if needed.

## Configure the Pricing Procedure for Decision Explainer

Enable decision explanations within your pricing procedure and map your templates to the specific pricing elements.

1. Open your pricing procedure in the pricing procedure builder.
2. If the procedure is active, deactivate it to make edits.
3. Refresh the procedure to ensure the latest metadata is available.
4. Choose an element for which you would like to enable decision explainer.
5. Click '**Pricing Procedure Properties** (gear icon) and select the **Show decision explainer** checkbox to enable decision explainer for the element.
6. In the Element Details panel, under the Decision Explainer section, enable **Show decision explanation**.
7. Configure the output messages:
    1. When Step Returns Output: Search for and select the Success message template you created earlier.
    2. Map Tokens: Click the icon next to the template field to map your message token (e.g., NetUnitPrice) to the corresponding Context Definition tag.
    3. \* When Step Errors: Search for and select the Failure message template you created earlier.
8. Save and activate your pricing procedure.

Click **Simulate** to verify that the price waterfall displays your custom explanation messages and dynamic token values for each step.