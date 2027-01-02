---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 657efe270365a675c394e9bc4c9f41d096eef3d4f80cd0b3584961dc24803ff9
title: Add Einstein Discovery Predictions to Your Flow
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9634a644ef0c4959d549bedbf83b5e183d2368ea9470f6188682e08d884bc1f
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Skip to main content](#main-content)

# Add Einstein Discovery Predictions to Your Flow

_Supported in Tableau Prep Builder version 2021.1.3 and later and on the web in Tableau Cloud and Tableau Server version 2021.2.0 and later._

Use Einstein Discovery-powered models to bulk score predictions for the data in your flow. Predictions can help you make better informed decisions and take actions to improve your business outcomes.

When applying these models, a new field for predicted outcomes (in the form of probability scores or estimated averages) is automatically added to your flow. You can also add top predictors and top improvements fields to your flow data by selecting these options when applying your model. Top predictors show factors that contributed most significantly to the prediction. Top improvements show suggested actions to take to improve the predicted outcome.

For example, to predict employee retention, you could build a model using historical data (where you already know the outcome) in Einstein Discovery, then apply that model to the data set in your flow and generate the predicted outcome. Prediction results are applied at the row-level, helping you dive deep into your analysis in Tableau.

If you need to apply multiple models to your data set, you can include multiple prediction steps in your flow. Each prediction step applies a single prediction model to the flow. Starting in version 2021.2, you can sign into multiple Einstein Discovery servers in a single flow to choose the models you need. Prior versions restrict you to a single Einstein Discovery server per flow.

**Note**: You must have a Salesforce license and user account that is configured to access Einstein Discovery to use this feature. See [Prerequisites](#Prerequisites) for more information.

## What is Einstein Discovery?

Einstein Discovery augments your business intelligence with statistical modeling and supervised machine learning to identify, surface, and visualize insights into your business data. It quickly sifts through millions of rows of data to find important correlations, predict outcomes, and suggest ways to improve those predicted outcomes.

For more information about Einstein Discovery, see [Getting Started with Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/), and [Explain, Predict, and Take Action with Einstein Discovery](https://help.tableau.com/current/prep/en-us/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) in Salesforce help. You can also expand your knowledge with the [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) trail in [Trailhead](https://trailhead.salesforce.com/en/home).

**Note**: Einstein Discovery in Tableau is powered by [salesforce.com](https://www.salesforce.com/). Consult your agreement with [salesforce.com](https://www.salesforce.com/) for applicable terms.

## Prerequisites

To configure and use Einstein Discovery predictions in your flow, you need certain licenses, access, and permissions in Salesforce and Tableau.

#### Salesforce Requirements

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><thead>
                            <tr>
                                <th class="table--plain" style="text-align: left;">requirement</th>
                                <th class="table--plain" style="text-align: left;">description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Salesforce license</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>One of the following licenses:
</p>
                                    <ul>
                                        <li>Einstein Discovery in Tableau license
</li>
                                        <li>Tableau CRM Plus license
</li>
                                        <li>Einstein Predictions license
</li>
                                    </ul>
                                    <p>These licenses are available for an extra cost.
</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Salesforce user account</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Account that is configured to access Einstein Discovery.
</p>
                                    <p>If you use the Einstein Discovery in Tableau license, your user account must have the <b>View Einstein Discovery Recommendations Via Connect API</b> system permission assigned to it.</p>
                                    <p>If you use either the Tableau CRM Plus license or Einstein Predictions license:</p>
                                    <ul>
                                        <li>To get predictions using already deployed Einstein Discovery models, the account must have the <b>View Einstein Discovery Recommendations</b> system permission assigned to it.</li>
                                        <li>To build, deploy, and manage predictions in Einstein Discovery, the account must have the <b>Manage Einstein Discovery permission</b> assigned to it.</li>
                                    </ul>
                                    <p>To configure user accounts, see <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Link to Set Up Einstein Discovery help topic in Salesforce help." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Set Up Einstein Discovery</a> in Salesforce help.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Administrator settings</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Salesforce administrators will need to:</p>
                                    <ul>
                                        <li><b>Tableau Prep Extensions</b>: Configure Salesforce to <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">create an external client app</a> (recommended) or <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">create a connected app</a>(deprecated) for Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">basic</a>). Required for Tableau Server only.</li>
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>

#### Tableau Prep Requirements

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><thead>
                            <tr>
                                <th class="table--plain" style="text-align: left;">requirement</th>
                                <th class="table--plain" style="text-align: left;">description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Tableau Prep license and permissions</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Creator license.</p>
                                    <p>As a creator you need to be able to sign into the Salesforce org account to access prediction definitions and add  models to your flow.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Tableau user account</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>In Tableau Server and Tableau Cloud version 2021.2 and later, users can save Salesforce user account credentials along with their Tableau user account.</p>
                                    <p>For more information about connecting to Salesforce data see <a href="https://help.tableau.com/current/prep/en-us/prep_connect.htm#salesforce_data" class="xref">Connect to Salesforce data</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain"><b>Administrator settings</b>
                                </td>
                                <td class="table--plain">
                                    <p>Tableau Server administrators will need to configure Tableau Server to integrate with Einstein Discovery for Tableau Prep. For more information, see <a href="https://help.tableau.com/current/server/en-us/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configure Einstein Discovery Integration</a> in the Tableau Server help.</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## Add prediction data to your flow

**Note**: In version 2021.1.4 and earlier, flows that include prediction steps can only be run manually in Tableau Prep Builder.

To apply Einstein Discovery predictions to your flow, you will need:

- Access to a Salesforce org.
- Access to Tableau Prep Builder version 2021.1.3 or later.
- If authoring or running flows on the web, access to Tableau Cloud or Tableau Server version 2021.2 or later that has been enabled for Einstein Discovery predictions.
- Einstein Discovery prediction models that are deployed in Salesforce.
- Source data in Tableau Prep with fields that match the model fields required by the Einstein Discovery prediction model.

1. Open Tableau Prep and connect to a data source.
2. Apply any cleaning operations as needed.
3. Click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon and select Prediction from the Add menu.
    
    ![A Tableau Prep flow line menu is open, and the Prediction option is selected.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_menu.png)
4. In the Prediction pane on the Settings tab, do one of the following, depending on your version:
    
    - **Version 2021.2 and later**: In the Connection drop-down, connect to your Salesforce server or select your Salesforce server from the list if you already have a connection established.
        
        ![The Settings tab is selected, and the Connection menu is open. Salesforce is selected.](/tableau/current/en-us/prep/en-us/Img/Prep_predictions_select_connection.png)
    - **Version 2021.1.4 and earlier**: Click Connect to Einstein Discovery.
        
        ![An error message prompts you to enter Salesforce credentials to connect to Einstein Discovery.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_signin.png)
    
    When connecting for the first time, a web page opens, asking you to sign in to your Salesforce account using your Salesforce credentials. After you sign in, a web page opens asking if you want to let Tableau access your Salesforce data. Click **Allow** to continue, and then close the resulting tab in your browser.
5. Click Select Prediction Definition. This opens the list of deployed models that you have access to. The models are built and deployed in Salesforce using Einstein Discovery. For more information about predictive models see, [About Models](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) in Salesforce help.
    
    ![The Prediction screen is set to the Settings tab. The Select Prediction Definition button is selected.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_definition1.png)
6. In the Prediction Definitions dialog, select the prediction definition that maps to your data set. To generate predicted outcomes using your flow data, all fields in the model must map to a corresponding flow field.
    
    ![The Prediction Definitions dialog shows a table of definitions. Employee Retention Prediction is selected.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_definition2.png)
7. In the Options section, select up to 3 top predictors and improvements to include in your flow data. This is supplemental data you can add to your flow.
    
    - Top predictors indicate which factors contributed the most to the predicted outcome.
    - Top improvements suggest actions to take to improve the predicted outcome.
    
    ![From the Settings tab, the check boxes for Top Predictors and Top Improvements are selected under the Options header.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_options.png)
8. In the Map Fields section, map your flow fields to your model fields.
    
    - All model fields must be mapped to a corresponding flow field.
    - Field names that match exactly are automatically mapped.
    - You can't map the same flow field to multiple model fields.
    - Model and flow field data types must match.
        
        If your flow field is assigned to a different data type, you'll need to change it to match the data type assigned to the model field.
        
        To change the data type, in the Map Fields section, simply click the data type for the flow field, then select the new data type in the menu. You can then change the data type back in a subsequent cleaning step.
        
        For more information about changing data types, see [Review the data types assigned to your data](https://help.tableau.com/current/prep/en-us/prep_explore.htm#reviewdatatypes).
    
    ![Map Fields options, including dimensions and measures.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_map_fields.png)
9. To apply your settings and run the model against your data, click Apply. The prediction results show in the profile pane and data grid.
    
    If you change any settings, you can click Apply again to re-run the model with your changes. If you leave the Prediction step before clicking Apply, the model won't run and your changes will be lost.
    
    ![The Tableau Prep Builder flow showing a Prediction added in the flow.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_results.png)

### Reviewing your results

After you apply the predictive model to your flow data you can generate your flow output and use the new data source to analyze the predicted outcomes at the row level in Tableau. To understand the results of the prediction model, let's look at an example.

In this topic, we applied the Employee Retention Prediction model to our employee data in Tableau Prep to get a probability score that an employee will stay with the company.

This gave us the following results:

![A table with a field in the Employee ID column selected.](/tableau/current/en-us/prep/en-us/Img/prep_predictions_results2.png)

Let's look at what these results tell us for Employee 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Question</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prediction</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Where is this?</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">How likely will this employee stay?</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery predicts that there is an 81.38% chance that they will stay.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Prediction field</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">What factors impact this result?</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The years with the current manager reduces the chance that this employee will stay by 2.2%.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Predictor 1 field (top predictor)</p>
                                <p>Predictor 1 Impact (percent impact of the top predictor)</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">What can improve this predicted outcome?</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Increasing the employee's monthly rate between 4923 to 5725 increases the likelihood that the employee stays by 3.86%.</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>Improvement 1 field (top improvement)</p>
                                <p>Improvement 1 impact (percent impact of making the suggested change)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>