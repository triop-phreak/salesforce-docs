---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d70f188d1d10204bfdecc59b97e87db22be1d866f26185749512323facdb352d
title: Add the Decision Explainer Log History Component to Application Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_add_decision_explainer_log_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_add_decision_explainer_log_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59e9b9351a6ffb96cffc3cfc0f09b3f779af620c6503fc38cd9e96b9bb299dea
description: Add the Decision Explainer Log History component to the appropriate Lightning record pages so that application reviewers can see an application's decision explanations.
products:
  - Public Sector
release: "264"
---
# Add the Decision Explainer Log History Component to Application Record Pages

Add the Decision Explainer Log History component to the appropriate Lightning record pages so that application reviewers can see an application's decision explanations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26564e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26564e63 ">To edit Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26564e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Decision Explainer Log History component shows the date and time, expression set name, and version number for each decision. Reviewers can click the action menu for any log entry and choose **View Details** to see the variables, values, and formulas that the expression set used to calculate the decision.

To add the Decision Explainer Log History component to application Lightning record pages:

1. From Setup, in Object Manager, click the object whose layout you want to edit. For example, click **Business License Application**.
2. Click **Lightning Record Pages** and then click the page layout name. For example, click **Business License Application Record Page**.
3. Click **Edit**.
4. Drag **Decision Explainer Log History** from the Components panel to the Lightning page canvas and position it where you want it to appear.
5. If desired, use the properties panel to add filter logic to control when the component appears on the page. For more information, see [Dynamic Lightning Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&type=5&language=en_US).
6. Save your changes and exit Lightning App Builder.
7. Repeat to add the Decision Explainer Log History component to individual application Lightning record pages.

#### See Also

- [Show Rule Explanations to Users](https://help.salesforce.com/s/articleView?id=ind.use_decision_explainer_in_expression_sets.htm&type=5&language=en_US)